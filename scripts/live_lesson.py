"""Publish one trusted lesson's editorial snapshot locally, without a write API."""

import argparse
import fcntl
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import time
from functools import lru_cache
from pathlib import Path

from gramlot_examples.gallery.gallery_application import lesson_links
from gramlot_examples.gallery.guide import LESSONS, ROOT
from gramlot_examples.gallery.localized import SOURCE_LANGUAGE, catalog, markdown_path

KEY = re.compile(r"[A-Za-z0-9_-]+")
LIMIT = 1024 * 1024


def digest(data):
    return hashlib.sha256(data).hexdigest()


def read(path, root):
    if path.resolve() != path or not path.is_relative_to(root) or not path.is_file():
        raise ValueError(f"Expected a regular file under {root}: {path}")
    with path.open("rb") as stream:
        raw = stream.read(LIMIT + 1)
    if len(raw) > LIMIT or b"\0" in raw:
        raise ValueError(f"Invalid text: {path}")
    return raw.decode("utf-8")


@lru_cache(maxsize=8)
def code_hashes(base, py, js):
    compile(py, str(base), "exec")
    result = subprocess.run(["node", "--input-type=module", "--check"], input=js, text=True, capture_output=True)
    if result.returncode:
        raise SyntaxError(result.stderr)
    return {"python": digest(py.replace("\r\n", "\n").encode()), "javascript": digest(js.encode())}


@lru_cache(maxsize=2)
def guide_entries(raw):
    return {key: (section, group, page) for section in json.loads(raw)
            for group in section["groups"] for page in group["pages"] for key in page["variants"]}


LANGUAGES = json.loads((ROOT / "resources/localization/config.json").read_bytes())["languages"]


@lru_cache(maxsize=512)
def translations(text, context=""):
    return {lang: value for lang in LANGUAGES
            if (value := catalog().lookup(SOURCE_LANGUAGE, text, lang, context))}


def metadata(root, key, card):
    entry = guide_entries(read(root / "gallery/guide.json", root)).get(key)
    if entry is None:
        # Legacy direct links have a card but do not belong in navigation or search.
        title = card["title"]
        section = dict(title=title, intro=title, mount=LESSONS[key]["path"].split("/")[0])
        group = dict(title=title, intro=title, key="direct")
        page = dict(title=title, variants=[key])
    else:
        section, group, page = entry
    fields = dict(title=card["title"], heading=page["title"], hint=page.get("hint", ""),
                  group=group["title"], intro=group["intro"], section=section["title"],
                  overview=section["intro"])
    tags = card.get("tags", [])
    if not isinstance(tags, list) or not all(isinstance(item, str) for item in tags):
        raise ValueError("Invalid tags")
    if not all(isinstance(value, str) and (name == "hint" or value.strip()) for name, value in fields.items()):
        raise ValueError("Invalid guide labels")
    return dict(fields, tags=tags, mount=section["mount"], groupKey=group["key"],
                variants=page["variants"], path=LESSONS[key]["path"],
                labels={name: translations(text, section.get("titleContext", "") if name == "section" else "")
                        for name, text in fields.items()})


def snapshot(key, root=ROOT, code=False):
    if not KEY.fullmatch(key) or key not in LESSONS:
        raise ValueError("Unknown lesson")
    mount, lesson = LESSONS[key]["path"].split("/", 1)
    pages = (root if mount == "gallery" else root / mount) / "pages"
    base = pages / lesson
    card = json.loads(read(base.with_suffix(".json"), root))
    summary = card["description"]
    if card["key"] != key or not isinstance(summary, str) or not summary.strip():
        raise ValueError("Invalid card")
    texts = {}
    md = base.with_suffix(".md")
    paths = {SOURCE_LANGUAGE: md}
    for language in LANGUAGES:
        path = pages / markdown_path(pages, md.relative_to(pages).as_posix(), language)
        if path != md:
            paths[language] = path
    for language, path in paths.items():
        body = read(path, root).replace("\r\n", "\n").strip()
        for prefix in ("# " + card["title"] + "\n", "**Try this:** " + summary, summary):
            body = body.removeprefix(prefix).strip()
        if not body:
            body = "Open Code to compare the source with the result in Example."
        texts[language] = lesson_links(lesson, body, lambda name: (pages / name).is_file())
    data = {"schema": 1, "key": key, "summary": summary, "summaries": translations(summary),
            "texts": texts, "index": metadata(root, key, card)}
    if code:
        # Only digests are exposed. The trusted servers load their own source files.
        data["code"] = code_hashes(base, read(base.with_suffix(".py"), root), read(base.with_suffix(".js"), root))
    return data


def write_atomic(path, raw):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as stream:
        tmp = Path(stream.name)
        try:
            stream.write(raw)
            stream.flush()
            os.fchmod(stream.fileno(), 0o644)
            os.fsync(stream.fileno())
            os.replace(tmp, path)
            fd = os.open(path.parent, os.O_RDONLY)
            try:
                os.fsync(fd)
            finally:
                os.close(fd)
        finally:
            tmp.unlink(missing_ok=True)


class Conflict(Exception):
    pass


def activate(folder, data, expected):
    key = data["key"]
    if not KEY.fullmatch(key):
        raise ValueError("Invalid key")
    folder.mkdir(parents=True, exist_ok=True)
    public = folder / "public" / (key + ".json")
    with (folder / (key + ".lock")).open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        old = json.loads(public.read_bytes()) if public.exists() else {}
        revision = old.pop("revision", 0)
        if expected != revision:
            raise Conflict(f"Expected revision {expected}, found {revision}")
        if old == data:
            return revision
        raw = json.dumps(dict(data, revision=revision + 1), ensure_ascii=False).encode()
        write_atomic(folder / "history" / key / f"{revision + 1}.json", raw)
        write_atomic(public, raw)
        return revision + 1


def rollback(folder, key, revision, target):
    if not KEY.fullmatch(key) or not 0 < target < revision:
        raise ValueError("Choose an earlier revision")

    def history(number):
        record = json.loads((folder / "history" / key / f"{number}.json").read_bytes())
        if record["key"] != key or record.pop("revision") != number:
            raise ValueError("History entry mismatch")
        return record

    data = history(target)
    if data.get("code") != history(revision).get("code"):
        raise ValueError("Restore changed executable sources separately before editorial rollback")
    return activate(folder, data, revision)


def rust_runtime(original, folder, keys):
    """Keep the original runtime and compiled routes intact. Register only named public assets."""
    runtime = json.loads(original.read_bytes())
    for key in keys:
        if not KEY.fullmatch(key) or key not in LESSONS:
            raise ValueError("Unknown lesson")
        path = folder.resolve() / "public" / (key + ".json")
        runtime["files"][f"/gallery-live/{key}.json"] = str(path)
    output = folder / "runtime-live.json"
    if original.resolve() == output.resolve():
        raise ValueError("Pass the original runtime")
    write_atomic(output, json.dumps(runtime).encode())
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("key", choices=sorted(LESSONS), metavar="KEY")
    parser.add_argument("folder", type=Path)
    parser.add_argument("--expected", type=int, required=True)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--watch", action="store_true")
    mode.add_argument("--rollback", type=int)
    parser.add_argument("--code", action="store_true", help="Notify trusted hosts about Python/JS edits")
    parser.add_argument("--rust-runtime", type=Path, help="Prepare a private copy with a live asset mapping")
    args = parser.parse_args()
    revision = args.expected
    if args.rollback is not None:
        print(rollback(args.folder, args.key, revision, args.rollback))
        return
    if args.rust_runtime:
        print(rust_runtime(args.rust_runtime, args.folder, [args.key]))
    last = None
    previous_error = None
    while True:
        try:
            data = snapshot(args.key, code=args.code)
            if data != last:
                if args.watch:
                    time.sleep(.05)
                    if data != snapshot(args.key, code=args.code):
                        continue
                revision = activate(args.folder, data, revision)
                print(f"{args.key} revision {revision}", flush=True)
                last = data
            previous_error = None
        except (ValueError, KeyError, TypeError, OSError, SyntaxError) as exc:
            if not args.watch:
                raise
            if str(exc) != previous_error:
                print(exc, file=sys.stderr)
                previous_error = str(exc)
            time.sleep(.5)
        if not args.watch:
            return
        time.sleep(.1)


if __name__ == "__main__":
    try:
        main()
    except Conflict as exc:
        sys.exit(str(exc))
    except KeyboardInterrupt:
        pass

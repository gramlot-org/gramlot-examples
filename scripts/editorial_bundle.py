"""Generate a review candidate from published lesson files only. No draft store or code."""
import argparse
import gzip
import json
import re
from collections import defaultdict
from pathlib import Path

from live_lesson import LESSONS, digest, snapshot, write_atomic


def encode(data):
    return (json.dumps(data, sort_keys=True, ensure_ascii=False, separators=(",", ":")) + "\n").encode()


def generate(folder, source, revision):
    if not re.fullmatch("[0-9a-f]{40}", source) or not 1 <= revision < 2**53:
        raise ValueError("Invalid source or revision")
    if folder.exists() and any(folder.iterdir()):
        raise ValueError("Use an empty directory for each candidate")
    checks = {}
    stats = defaultdict(list)

    def store(kind, value):
        raw = encode(value)
        sha = digest(raw)
        name = "manifest.json" if kind == "manifest" else f"objects/{sha}.json"
        if len(raw) > 800 * 1024:
            raise ValueError(f"Oversize {kind}: {len(raw)} bytes")
        stats[kind].append((len(raw), len(gzip.compress(raw, mtime=0))))
        write_atomic(folder / name, raw)
        checks[name] = sha
        return sha

    entries = {}
    for key in sorted(LESSONS):
        row = snapshot(key)
        payload = {field: row[field] for field in ("key", "summary", "summaries", "texts")}
        entries[key] = dict(index=row["index"], body=store("lesson", payload))
    index = store("index", entries)
    store("manifest", dict(schema=3, status="approved", source=source, revision=revision, index=index))
    lines = "".join(f"{sha}  {name}\n" for name, sha in sorted(checks.items()))
    write_atomic(folder / "SHA256SUMS", lines.encode())
    for kind, sizes in stats.items():
        raw, compressed = zip(*sizes)
        print(f"Editorial {kind}: count={len(raw)} raw={sum(raw)} max={max(raw)} "
              f"gzip={sum(compressed)} gzip_max={max(compressed)}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--source", required=True)
    parser.add_argument("--revision", required=True, type=int)
    args = parser.parse_args()
    generate(args.folder, args.source, args.revision)

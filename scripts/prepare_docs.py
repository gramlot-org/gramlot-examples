"""Stage the public manual: the README and the guides. The lessons are in the gallery, not in the manual."""
import posixpath
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GUIDES = ("docs/030-using-the-gallery.md", "docs/015-database-galleries.md", "docs/035-feature-coverage.md", "docs/005-repository-map.md", "docs/020-mobile-modules.md", "docs/010-gallery.md")
REPOSITORY = "https://github.com/gramlot-org/gramlot-examples/blob/main/"
# A lesson link that starts with "/" names a path of the hosted gallery site.
HOSTED_GALLERY = "https://gallery-py.gramlot.dev"


def stage():
    documents = {"README.md": "index.md", **{p: p for p in GUIDES}}
    destination = ROOT / "build/docs-source"
    if destination.exists():
        shutil.rmtree(destination)
    destination.mkdir(parents=True)
    shutil.copyfile(ROOT / "docs/conf.py", destination / "conf.py")
    shutil.copytree(ROOT / "docs/_static", destination / "_static")
    shutil.copyfile(ROOT / "docs/gramlot-logo.svg", destination / "_static/gramlot-logo.svg")

    def toc(entries, caption):
        return "\n\n```{toctree}\n:maxdepth: 1\n:caption: " + caption + "\n\n" + "\n".join(entries) + "\n```\n"

    def add_toc(text, entries, caption):
        positions = [text.find(marker) for marker in ("\n## ", "\n<details>")]
        position = min((p for p in positions if p >= 0), default=len(text))
        release = "\nCurrent release: {sub-ref}`release`.\n"
        return text[:position] + release + toc(entries, caption) + text[position:]

    for source, target in documents.items():
        text = (ROOT / source).read_text()
        if source == "docs/015-database-galleries.md":
            text = text.partition("> **Historical record**")[0]
        if source == "docs/010-gallery.md":
            # Keep old block URLs usable, but do not teach superseded implementations.
            anchors = re.findall(r'<a id="([^"]+)"></a>', text)
            text = ("# Historical gallery engineering record\n\n"
                    "These dated notes describe earlier implementations. For current behavior, "
                    "read [Using the gallery](030-using-the-gallery.md).\n\n"
                    "The complete record remains [in the repository](" + REPOSITORY + source + ").\n\n")
            for anchor in anchors:
                text += (f'<a id="{anchor}"></a>\n\n'
                         f'[Historical block {anchor}]({REPOSITORY}{source}#{anchor})\n\n')
        text = re.sub(r'<a id="([^"]+)"></a>', r'(\1)=', text)
        def link(match):
            label, url = match.groups()
            if url.startswith("/"):
                return f"[{label}]({HOSTED_GALLERY}{url})"
            path, separator, fragment = url.partition("#")
            if path.startswith(REPOSITORY):
                path = path[len(REPOSITORY):]
            elif "://" not in path and not path.startswith(("#", "/")) and path:
                path = posixpath.normpath(posixpath.join(posixpath.dirname(source), path))
            if path.endswith("/"):
                path += "README.md"
            if path not in documents and f"{path}/README.md" in documents:
                path += "/README.md"
            if path in documents and fragment.startswith("ge-"):
                return f"{{ref}}`{label} <{fragment}>`"
            if path in documents:
                url = posixpath.relpath(documents[path], posixpath.dirname(target) or ".") + separator + fragment
            elif "://" not in url and path.endswith(".md") and (ROOT / path).is_file():
                # A lesson has no page in this manual: link its source.
                url = REPOSITORY + path + separator + fragment
            return f"[{label}]({url})"
        text = re.sub(r"\[([^\]\n]+)\]\(([^)\s]+)\)", link, text)
        if source == "README.md":
            text = add_toc(text, [str(Path(p).with_suffix("")) for p in GUIDES], "Use the gallery")
        output = destination / target
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(text)
    print(f"Staged {len(documents)} public pages.")
    return documents


if __name__ == "__main__":
    stage()

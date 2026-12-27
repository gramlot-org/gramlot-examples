"""Translations and localized lesson resources of the Gallery. The JavaScript counterpart is localized.js."""
from genro_localization import Catalog
from genro_localization.resources import select_resource
import json
import re
from functools import cache
from importlib.resources import files
from pathlib import Path

# The packages that own the catalogues the Gallery reads. The catalogues stay separate.
SOURCE_LANGUAGE = json.loads(files("gramlot_examples").joinpath(
    "resources/localization/config.json").read_text(encoding="utf-8"))["sourceLanguage"]
PACKAGES = ("gramlot_examples", "gramlot")

# A qualified literal: `text::[source]` or `text::[source/context]`.
MARKED = re.compile(r"(?P<text>.*)::\[(?P<source>[a-zA-Z]+(?:-[a-zA-Z0-9]+)*)(?:/(?P<context>[^\[\]\r\n]+))?\]", re.DOTALL)


@cache
def catalog():
    """Load the catalogues once, independently of the current UI language."""
    return Catalog.load(*(files(package).joinpath("resources/localization/localization.jsonl")
                          for package in PACKAGES))


def gallery_localizer(language):
    """Resolve qualified literals and parameterized RPC templates for this request."""
    messages = catalog()

    def localizer(marked, params=None):
        match = MARKED.fullmatch(marked)
        if params is not None:
            return messages.render(match["source"], match["text"], [language], params, match["context"] or "")
        return messages.lookup(match["source"], match["text"], language, match["context"] or "")

    return localizer


def markdown_path(root, path, language):
    """The path, relative to ``root``, of the ``language`` text of ``path``; ``path`` when it has none."""
    base = Path(root).resolve()

    def available(candidate):
        file = base / candidate
        return file.is_file() and file.resolve().is_relative_to(base)

    return select_resource(path, language, SOURCE_LANGUAGE, available)[0]

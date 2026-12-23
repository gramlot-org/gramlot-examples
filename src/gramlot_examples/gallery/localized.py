"""Translations and localized lesson resources of the Gallery. The JavaScript counterpart is localized.js."""
import json
import re
from functools import cache
from importlib.resources import files
from pathlib import Path

# The packages that own the catalogues the Gallery reads. The catalogues stay separate.
PACKAGES = ("gramlot_examples", "gramlot")

# A qualified literal: `text::[source]` or `text::[source/context]`.
MARKED = re.compile(r"(?P<text>.*)::\[(?P<source>[a-zA-Z]+(?:-[a-zA-Z0-9]+)*)(?:/(?P<context>[^\[\]\r\n]+))?\]", re.DOTALL)


@cache
def catalog(package):
    """The rows of the catalogue of ``package``, by source language, context and source text."""
    resource = files(package).joinpath("resources/localization/localization.jsonl")
    rows = {}
    for line in resource.read_text(encoding="utf-8").split("\n"):
        if line.strip():
            row = json.loads(line)
            rows.setdefault((row["dict"], row.get("context"), row["key"]), []).append(row)
    return rows


def gallery_localizer(language):
    """The localizer of ``wire_source`` for the target ``language``.

    It returns None when no catalogue translates the literal. Two different translations of the
    same literal are an error: no package has precedence."""
    catalogs = [catalog(package) for package in PACKAGES]

    def localizer(marked):
        match = MARKED.fullmatch(marked)
        identity = (match["source"], match["context"], match["text"])
        translations = {row[language] for rows in catalogs for row in rows.get(identity, ()) if language in row}
        if len(translations) > 1:
            raise ValueError(f"Conflicting '{language}' translations of {marked!r}")
        return next(iter(translations), None)

    return localizer


def markdown_path(root, path, language):
    """The path, relative to ``root``, of the ``language`` text of ``path``; ``path`` when it has none."""
    if not language or not re.fullmatch(r"[a-z]{2,3}", language):
        return path
    original = Path(path)
    candidate = original.parent / "_localized" / language / original.name
    return candidate.as_posix() if (Path(root) / candidate).is_file() else path

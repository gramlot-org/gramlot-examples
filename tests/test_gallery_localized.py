"""The Gallery localizer reads the distributed catalogues of the examples and of core."""
import json
from importlib.resources import files

from babel import Locale
from babel.numbers import format_decimal
import pytest
from genro_bag import Bag
from gramlot import GramlotBuilder

from gramlot_examples.gallery.localized import PACKAGES, gallery_localizer, markdown_path


def catalog(package):
    # Independent oracle: check the shipped rows, not the runtime's index.
    resource = files(package).joinpath("resources/localization/localization.jsonl")
    rows = {}
    for line in resource.read_text(encoding="utf-8").splitlines():
        if line.strip():
            row = json.loads(line)
            rows.setdefault((row["dict"], row.get("context"), row["key"]), []).append(row)
    return rows


def marked(identity):
    source, context, text = identity
    return f"{text}::[{source}{'/' + context if context else ''}]"


@pytest.mark.parametrize("package", PACKAGES)
@pytest.mark.parametrize("language", ["it", "es", "de", "fr", "ar", "zh", "pl", "pt"])
def test_every_row_reaches_the_localizer(package, language):
    localizer = gallery_localizer(language)
    rows = catalog(package)
    assert rows
    for identity, entries in rows.items():
        for row in entries:
            if "{#}" in row["key"]:
                locale = Locale.parse(language)
                for count in (0, 1, 2, 3, 5, 11, 22, 101, 1234, 1000000):
                    form = row[f"{language}_{locale.plural_form(count)}"]
                    assert form
                    expected = form.replace("{#}", format_decimal(count, locale=locale))
                    assert localizer(marked(identity), {"count": count}) == expected
            else:
                assert row[language]
                assert localizer(marked(identity)) == row[language]


@pytest.mark.parametrize("package", PACKAGES)
def test_wire_source_uses_the_distributed_catalogue(package):
    identity, italian = next((identity, row["it"]) for identity, rows in catalog(package).items()
                             for row in rows if row.get("it"))
    builder = GramlotBuilder()
    builder.root.p(marked(identity))
    builder.root.p("Not in any catalogue::[en]")
    wire = builder.wire_source(gallery_localizer("it")).to_tytxl()
    assert [node.value for node in Bag.from_tytxl(wire)[1].nodes] == [italian, "Not in any catalogue"]


def test_source_language_and_context_belong_to_the_identity():
    source, context, text = next(identity for identity, rows in catalog("gramlot_examples").items()
                                 if any("it" in row for row in rows))
    localizer = gallery_localizer("it")
    assert localizer(marked(("xx", context, text))) is None
    assert localizer(marked((source, "unknown-context", text))) is None


def test_markdown_path(tmp_path):
    translated = tmp_path / "family/lesson_md_localized/it/lesson.md"
    translated.parent.mkdir(parents=True)
    translated.write_text("Lezione", encoding="utf-8")
    assert markdown_path(tmp_path, "family/lesson.md", "it") == "family/lesson_md_localized/it/lesson.md"
    assert markdown_path(tmp_path, "family/lesson.md", "fr") == "family/lesson.md"


def test_installed_lesson_translations_match_the_reviewed_manifest():
    from hashlib import sha256

    root = files("gramlot_examples")
    manifest = json.loads(root.joinpath("resources/localization/markdown.json").read_text(encoding="utf-8"))
    assert manifest
    for relative, hashes in manifest.items():
        directory, folder, language, name = relative.rsplit("/", 3)
        assert folder == name[:-3] + "_md_localized"
        original = directory + "/" + name
        assert markdown_path(root, original, language) == relative
        assert sha256(root.joinpath(relative).read_bytes()).hexdigest() == hashes["sha256"]
        assert sha256(root.joinpath(original).read_bytes()).hexdigest() == hashes["original_sha256"]


def test_advanced_section_is_distinct_from_grid_options():
    from genro_localization import Catalog

    assert ("en", None, "Advanced") not in catalog("gramlot_examples")
    paths = [files(package).joinpath("resources/localization/localization.jsonl") for package in PACKAGES]
    for order in (paths, paths[::-1]):
        messages = Catalog.load(*order)
        assert messages.lookup("en", "Advanced", "it", "gallery-section") == "Avanzati"
        assert messages.lookup("en", "Advanced", "it") == "Avanzate"

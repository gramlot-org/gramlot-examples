"""The Gallery localizer reads the distributed catalogues of the examples and of core."""
import pytest
from genro_bag import Bag
from gramlot import GramlotBuilder

from gramlot_examples.gallery.localized import PACKAGES, catalog, gallery_localizer, markdown_path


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
    translated = tmp_path / "family/_localized/it/lesson.md"
    translated.parent.mkdir(parents=True)
    translated.write_text("Lezione", encoding="utf-8")
    assert markdown_path(tmp_path, "family/lesson.md", "it") == "family/_localized/it/lesson.md"
    assert markdown_path(tmp_path, "family/lesson.md", "fr") == "family/lesson.md"

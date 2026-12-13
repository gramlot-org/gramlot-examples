"""The visual editor's upload target validates before returning Source."""
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path

import pytest
from genro_bag import BagSerializationError
from gramlot import GramlotBuilder
from gramlot.documents import write_grmlt
from gramlot.server import GramlotFileServer


SOURCE = Path(__file__).resolve().parents[1] / 'src/gramlot_examples/pages/07-tools/02-visual_source.py'
spec = spec_from_file_location('visual_source_upload', SOURCE)
module = module_from_spec(spec)
spec.loader.exec_module(module)


def test_visual_editor_loads_browser_logic():
    server = GramlotFileServer(SOURCE.parent)
    resources = server.resolve_resources(SOURCE.stem, server.resolve_page(SOURCE.stem))
    assert [item["url"] for item in resources["js"]] == ["/02-visual_source_aux.js"]


def test_source_upload_accepts_single_page_root_and_preserves_result():
    builder = GramlotBuilder()
    builder.root.div(node_label='pageRoot').p('Example')
    wire = write_grmlt(builder.wire_source())
    target = module.Page().import_source({'name':'test.grmlt'})
    target.write(wire.encode())
    assert target.finish() == {'state':'completed', 'result':wire}
    assert target.abort() == {'state':'completed', 'result':wire}


def test_source_upload_rejects_invalid_data_and_filename():
    with pytest.raises(ValueError, match='grmlt'):
        module.Page().import_source({'name':'test.txt'})
    target = module.SourceImport()
    target.write(b'not typed Source')
    with pytest.raises(BagSerializationError, match='line 1: invalid JSON'):
        target.finish()
    assert target.abort() == {'state':'unsaved'}

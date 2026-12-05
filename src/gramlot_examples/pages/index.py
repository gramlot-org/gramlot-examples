from pathlib import Path

from gramlot import IndexPage
from gramlot_examples.gallery import catalog_navigation

# The lessons of the first trial of the new galleries.
LESSONS = ("03-controllers/01-logic/03-named_logic", "04-rpc/01-server_calls/01-endpoint")


class Page(IndexPage):
    title = "Base"
    sidebar_tools = ("navigation",)
    # In a gallery folder ``index.js`` is the JavaScript version of the page: the browser file is ``index_aux.js``.
    js_auto_requires = "{page}_aux"
    navigation = catalog_navigation(Path(__file__).resolve().parents[1] / "catalog.json", LESSONS)

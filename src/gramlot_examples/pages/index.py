from pathlib import Path

from gramlot import IndexPage
from gramlot_examples.gallery import catalog_navigation


class Page(IndexPage):
    title = "Base"
    sidebar_tools = ("navigation",)
    # In a gallery folder ``index.js`` is the JavaScript version of the page: the browser file is ``index_aux.js``.
    js_auto_requires = "{page}_aux"
    navigation = catalog_navigation(Path(__file__).resolve().parents[1] / "catalog.json")

from base64 import b64encode
from importlib.resources import files

from genro_bag import Bag
from gramlot import MultiFramePage
from gramlot_examples.gallery.settings import gallery_settings
import json
from gramlot_examples.database_gallery.pages.index import Page as Database
from gramlot_examples.asqueel_gallery.pages.index import Page as Asqueel
from gramlot_examples.pages.index import Page as Base
from gramlot_examples.chart_gallery.pages.index import Page as Chart
from gramlot_examples.advanced_gallery.pages.index import Page as Advanced
from gramlot_examples.examples_gallery.pages.index import Page as Examples


ICON = files("gramlot").joinpath("resources/assets/branding/svg/gramlot-mark-primary.svg")
# Optical weight for the small toolbar rendering only, in the mark's own units.
MARK_STYLE = b'<style>g[fill]{stroke-width:28;stroke-linejoin:round}g[fill="#456BC4"]{stroke:#456BC4}g[fill="#FFC400"]{stroke:#FFC400}</style>'
LOGO = "data:image/svg+xml;base64," + b64encode(ICON.read_bytes().replace(b"</svg>", MARK_STYLE + b"</svg>")).decode("ascii")


def search_choices(branch, frame, path):
    """Use the index's actual leaves, including overviews and unwrapped applications."""
    for item in branch.nodes:
        if isinstance(item.value, Bag):
            yield from search_choices(item.value, frame, [*path, item.attr["title"]])
        else:
            for variant in json.loads(item.attr.get("variants", "[]")):
                yield f"{frame}|{variant['url']}", f"{variant['title']} · {variant['key']} · {item.attr['title']} · {' › '.join(path)}"
            if "variants" in item.attr:
                continue
            yield f"{frame}|{item.attr['url']}", f"{item.attr['title']}  ·  {' › '.join(path)}"


_revision = files("gramlot_examples").joinpath("gallery/dist/revision.json")
_VERSION = json.loads(_revision.read_text())["label"] if _revision.is_file() else "unversioned"
_TITLE = f"Gramlot Gallery · Python · {_VERSION}"


class Page(MultiFramePage):
    title = _TITLE
    show_tabs = False

    js_auto_requires = "{page}_aux"

    galleries = (
        (Base, "home", "/gallery/"),
        (Chart, "chart", "/chart_gallery/"),
        (Advanced, "code", "/advanced_gallery/"),
        (Examples, "layers", "/examples_gallery/"),
    )

    def command_bar(self, frame):
        header = frame.top.header(datapath=self.datapath, display="flex", align_items="center",
                                  gap="6px", padding="1px 10px", min_width=0,
                                  class_="gramlot-index-header")
        header.img(src=LOGO, alt="", width="40px", height="40px", max_block_size="40px", flex_shrink=0)
        header.span(_TITLE, title=_TITLE, class_="gallery-title", flex=1, min_width=0, font_weight=700,
                    white_space="nowrap", overflow="hidden", text_overflow="ellipsis")
        header.span(_VERSION.split(" · ")[0], title=_TITLE, class_="gallery-branch", flex=1,
                    min_width=0, font_weight=700, overflow_wrap="anywhere")
        self.gallery_menu(header.menu(id="multiframe-menubar", presentation="bar", labelPosition="tooltip",
                                icon_size=20, width="max-content", flex="0 0 auto", aria_label=self._texts()["tools"]))
        captions = Bag()
        for record in self.frames:
            captions.set_item(record["code"], record["caption"])
        header.dataSetter(".captions", captions)
        header.dataFormula(".activeCaption", formula="captions.getItem(active)",
                           captions="^.captions", active="^.active", _init=True)

    def menubar(self, bar):
        # MultiFramePage on develop supplies a rail. Use its frame for the gallery toolbar.
        rail = bar.parent_node
        rail.set_attr({"hidden": True, "width": "0px"})
        bar.set_attr({"id": "gallery-unused-rail"})
        self.command_bar(rail.parent_node)

    def gallery_menu(self, bar):
        sections = bar.menuline(id="gallery-sections", caption="^.activeCaption").menu()
        hosted = self.application.gallery_navigation if self.application is not None else {}
        galleries = list(self.galleries)
        if hosted.get("database_gallery"):
            galleries.insert(1, (Database, "database", "/database_gallery/"))
        if hosted.get("asqueel_gallery"):
            galleries.append((Asqueel, "database", "/asqueel_gallery/"))
        self.search_trees = []
        for index, icon, url in galleries:
            self.openframe(sections, caption=index.title, icon=icon, url=url)
            self.search_trees.append(hosted.get(url.strip("/"), index.navigation))
        if self.application is not None and self.application.show_mobile:
            self.openframe(sections, caption="Mobile application", icon="home", url="/mobile-application/")
            self.search_trees.append(None)
        bar.menuline(id="gallery-search-button", caption="Search all galleries", icon="search",
                     action="this.SET('.searchOpen', true)")
        self.opensettings(bar)

    def center(self, pane):
        super().center(pane)
        choices = Bag()
        for record, tree in zip(self.frames, self.search_trees, strict=True):
            if tree is None:
                continue
            code = record["code"]
            for key, label in search_choices(tree, code, [record["caption"]]):
                choices.set_item(f"r{len(choices)}", label, key=key)
            child = pane.value.get_node_by_attr("id", f"{self.shell_id}-{code}-iframe")
            child.set_attr({"onStarted": f"this.SET('.ready.{code}', true)"})
            pane.dataController(func="openSearchResult", choice="^.searchChoice", frame=code,
                                ready=f"^.ready.{code}", target=child)
        pane.dataSetter(".searchIndex", choices)
        dialog = pane.dialog(nodeId="gallerySearch", title="Search all galleries", open="^.searchOpen",
                             width="min(calc(var(--gramlot-search-width) + 26px), 92vw)", height="110px")
        field = dialog.frame.center.formlet(columns=1, padding="12px").callbackSelect(
            id="gallery-search", variant="search", value="^.searchChoice", callback="searchGalleries",
            placeholder="Search by title or path", aria_label="Search by title or path")
        pane.dataController(func="focusSearch", subscribe_gallerySearch_opened=True, field=field)

    def settings(self, options):
        gallery, fields = gallery_settings(options)
        fields.horizontalSlider(id="gallery-softness", lbl="Background", value="^.softness",
                                min=0, max=100, step=1, live=True, thin=True, showValue=True, width="100%")
        fields.horizontalSlider(id="gallery-tree-inset", lbl="Tree inset (px)", value="^.treeInset",
                                min=0, max=4, step=1, live=True, thin=True, showValue=True, width="100%")
        gallery.dataController(func="changeTreeInset", width="^.treeInset")
        gallery.dataController(func="setupSoftness", _onStart=True)
        gallery.dataController(func="changeSoftness", level="^.softness")
        return fields

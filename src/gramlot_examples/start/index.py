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


class Page(MultiFramePage):
    title = "Gallery Python"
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
        header.span(self.title + " –", id="gallery-title", class_="gallery-title", font_weight=700, white_space="nowrap")
        self.gallery_menu(header.menu(id="multiframe-menubar", presentation="bar", flex="1 1 0",
                                      min_width=0, aria_label="Gallery"))
        header.callbackSelect(id="gallery-search", variant="search", value="^.searchChoice",
                              callback="searchGalleries", placeholder="Search all galleries",
                              aria_label="Search all galleries", width="var(--gallery-search-width, clamp(12rem, 32vw, 22rem))",
                              style="--gramlot-field-radius:var(--gramlot-comp-search-bar-container-shape)")
        self.opensettings(header.menu(presentation="bar", labelPosition="tooltip", icon_size=20,
                                      flex="0 0 3rem", aria_label=self._texts()["tools"]))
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

    def _common_settings(self, options):
        # The section selector is the only way to switch galleries.
        pass

    def center(self, pane):
        stack = pane.stackContainer(node_label="frames", height="100%", selectedPage="^.active")
        choices = Bag()
        for record, tree in zip(self.frames, self.search_trees, strict=True):
            code = record["code"]
            panel = stack.contentPane(node_label=code, pageName=code, height="100%", overflow="hidden")
            panel.iframe(id=f"{self.shell_id}-{code}-iframe", src=f"^.opened.{code}",
                         title=record["caption"], width="100%", height="100%", display="block",
                         border=0, copy_paths="_gramlot.settings")
            if tree is None:
                continue
            for key, label in search_choices(tree, code, [record["caption"]]):
                choices.set_item(f"r{len(choices)}", label, key=key)
            child = pane.value.get_node_by_attr("id", f"{self.shell_id}-{code}-iframe")
            child.set_attr({"onStarted": f"this.SET('.ready.{code}', true)"})
            pane.dataController(func="openSearchResult", choice="^.searchChoice", frame=code,
                                ready=f"^.ready.{code}", target=child)
        pane.dataSetter(".searchIndex", choices)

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

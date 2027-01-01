from genro_bag import Bag
from gramlot import MultiFramePage
import json
import os
from gramlot_examples.gallery.source_icons import LOGO
from gramlot_examples.database_gallery.pages.index import Page as Database
from gramlot_examples.asqueel_gallery.pages.index import Page as Asqueel
from gramlot_examples.pages.index import Page as Base
from gramlot_examples.chart_gallery.pages.index import Page as Chart
from gramlot_examples.advanced_gallery.pages.index import Page as Advanced
from gramlot_examples.examples_gallery.pages.index import Page as Examples


def search_choices(branch, frame, path):
    """Use the index's actual leaves, including overviews and unwrapped applications."""
    for item in branch.nodes:
        if isinstance(item.value, Bag):
            yield from search_choices(item.value, frame, [*path, item.attr["title"]])
        else:
            trail = [title if title == Advanced.title else f"{title}::[en]" for title in path]
            if "variants" in item.attr:
                for variant in json.loads(item.attr["variants"]):
                    yield f"{variant['title']}::[en]", dict(
                        key=f"{frame}|{variant['url']}", code=variant["key"], tags=" ".join(variant["tags"]),
                        description=f"{item.attr['title']}::[en]", trail=trail)
            else:
                yield f"{item.attr['title']}::[en]", dict(key=f"{frame}|{item.attr['url']}", trail=trail)


class Page(MultiFramePage):
    title = "Gallery Python"
    show_tabs = False

    js_requires = "guide_labels_aux"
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
        header.menu(id="multiframe-menubar", presentation="bar", aria_label="Gallery",
                    slots="brand,sections,*,search,languageSelector,settings", icon_size=20, labelPosition="tooltip")
        captions = Bag()
        for record in self.frames:
            captions.set_item(record["code"], record["caption"])
        header.dataSetter(".captions", captions)
        header.dataFormula(".activeCaption", formula="captions.getItem(active)",
                           captions="^.captions", active="^.active", _init=True)

    def slot_settings(self, bar):
        self.opensettings(bar, tooltip="Settings").set_attr({"caption": ""})

    def slot_brand(self, bar):
        header = bar.menuline(group=True, id="gallery-brand")
        header.img(src=LOGO, alt="", width="40px", height="40px", max_block_size="40px", flex_shrink=0)
        header.span(self.title + " –", id="gallery-title", class_="gallery-title", font_weight=700, white_space="nowrap")

    def slot_search(self, bar):
        header = bar.menuline(group=True, id="gallery-search-group")
        header.callbackSelect(id="gallery-search", variant="search", value="^.searchChoice",
                              callback="searchGalleries", placeholder="Search all galleries",
                              aria_label="Search all galleries", width="var(--gallery-search-width, clamp(12rem, 32vw, 22rem))",
                              style="--gramlot-field-radius:var(--gramlot-comp-search-bar-container-shape)")

    def menubar(self, bar):
        # MultiFramePage on develop supplies a rail. Use its frame for the gallery toolbar.
        rail = bar.parent_node
        rail.set_attr({"hidden": True, "width": "0px"})
        bar.set_attr({"id": "gallery-unused-rail"})
        self.command_bar(rail.parent_node)

    def slot_sections(self, bar):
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
        pane.dataController(func="setupGalleryBars", _onStart=True, liveKeys=os.getenv("GRAMLOT_EDITORIAL_KEYS") or os.getenv("GRAMLOT_LIVE_LESSONS", ""),
                            approvedOnly=bool(os.getenv("GRAMLOT_EDITORIAL_KEYS")))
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
            for title, attributes in search_choices(tree, code, [record["caption"]]):
                choices.set_item(f"r{len(choices)}", title, _attributes=attributes)
            child = pane.value.get_node_by_attr("id", f"{self.shell_id}-{code}-iframe")
            child.set_attr({"onStarted": f"this.SET('.ready.{code}', true)"})
            pane.dataController(func="openSearchResult", choice="^.searchChoice", frame=code,
                                ready=f"^.ready.{code}", target=child)
        pane.dataSetter(".searchIndex", choices)

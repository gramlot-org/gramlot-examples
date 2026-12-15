from genro_bag import Bag
from gramlot import MultiFramePage
from gramlot_examples.tutorial_gallery.pages.index import Page as Tutorial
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
            yield f"{frame}|{item.attr['url']}:{item.attr['title']}  ·  {' › '.join(path)}"


class Page(MultiFramePage):
    title = "Gramlot galleries"

    js_auto_requires = "{page}_aux"

    galleries = (
        (Tutorial, "play", "/tutorial_gallery/"),
        (Base, "home", "/gallery/"),
        (Chart, "chart", "/chart_gallery/"),
        (Advanced, "code", "/advanced_gallery/"),
        (Examples, "layers", "/examples_gallery/"),
    )

    def menubar(self, bar):
        hosted = self.application.gallery_navigation if self.application is not None else {}
        galleries = list(self.galleries)
        if hosted.get("asqueel_gallery"):
            galleries.append((Asqueel, "database", "/asqueel_gallery/"))
        self.search_trees = []
        for index, icon, url in galleries:
            self.openframe(bar, caption=index.title, icon=icon, url=url)
            self.search_trees.append(hosted.get(url.strip("/"), index.navigation))
        if self.application is not None and self.application.show_mobile:
            self.openframe(bar, caption="Mobile application", icon="home", url="/mobile-application/")
            self.search_trees.append(None)
        bar.spacer(flex=1)
        bar.menuline(id="gallery-search-button", caption="Search all galleries", icon="search",
                     action="this.SET('.searchOpen', true)")
        self.opensettings(bar)

    def center(self, pane):
        super().center(pane)
        choices = []
        for record, tree in zip(self.frames, self.search_trees, strict=True):
            if tree is None:
                continue
            code = record["code"]
            choices.extend(search_choices(tree, code, [record["caption"]]))
            child = pane.value.get_node_by_attr("id", f"{self.shell_id}-{code}-iframe")
            child.set_attr({"onStarted": f"this.SET('.ready.{code}', true)"})
            pane.dataController(func="openSearchResult", choice="^.searchChoice", frame=code,
                                ready=f"^.ready.{code}", target=child)
        dialog = pane.dialog(nodeId="gallerySearch", title="Search all galleries", open="^.searchOpen",
                             width="min(calc(var(--gramlot-search-width) + 26px), 92vw)", height="110px")
        field = dialog.frame.center.formlet(columns=1, padding="12px").filteringSelect(
            id="gallery-search", variant="search", value="^.searchChoice", values="\n".join(choices), separator="\n",
            placeholder="Search by title or path", aria_label="Search by title or path")
        pane.dataController(func="focusSearch", subscribe_gallerySearch_opened=True, field=field)

    def settings(self, pane):
        fields = super().settings(pane)
        # The frames of ``MultiFramePage`` and of ``IndexPage`` have ``copy_paths="_gramlot.settings"``:
        # the galleries and the lessons receive these settings.
        fields.filteringSelect(validate_notnull=True, lbl="Label position", id="gallery-label-position",
                               value="^_gramlot.settings.lbl_position", default="TL",
                               values="TL:Top left,TC:Top center,TR:Top right,"
                                      "L:Left,R:Right,BL:Bottom left,BC:Bottom center,BR:Bottom right")
        fields.filteringSelect(validate_notnull=True, lbl="Touch mode", id="gallery-touch-mode",
                               value="^_gramlot.settings.touchMode", default="auto",
                               values="auto:Automatic,on:On,off:Off")
        return fields

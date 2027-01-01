"""Persistent command frame for the hosted Python galleries."""
from genro_bag import Bag
from .guide import ADVANCED
from gramlot import IndexPage, Page

GALLERIES = {
    "tutorial_gallery": ("Tutorial", "play"),
    "gallery": ("Base", "home"),
    "chart_gallery": ("Chart", "chart"),
    "advanced_gallery": (ADVANCED, "code"),
    "asqueel_gallery": ("Asqueel", "/gallery/gallery/asqueel.svg"),
}


class GalleryWorkspace(Page):
    title = "Gramlot galleries"
    css = IndexPage.css
    initial_gallery = "tutorial_gallery"

    def main(self, root):
        frame = root.framePane(id="gallery-workspace-frame", datapath="galleryWorkspace", height="100dvh")
        selected = self.initial_gallery
        state = Bag(dict(active=selected, themeGroup="gramlot-galleries", position="auto", portrait=False, toolsReady=False))
        for key in GALLERIES:
            state.set_item(f"urls.{key}", f"/{key}/catalogue")
        state.set_item("urls.documentation", "https://gramlot.readthedocs.io/en/latest/")
        state.set_item(f"opened.{selected}", state.get_item(f"urls.{selected}"))
        frame.dataSetter("galleryWorkspace", state)

        frame.dataFormula(".bottom", "position === 'bottom' || (position === 'auto' && portrait)",
                          position="^.position", portrait="^.portrait", _init=True)
        region = frame.left
        region.set_attr({
            "id": "workspace-rail-region", "class": "gramlot-index-rail-region",
            "padding": "^.bottom:={} ? '3px' : 'calc(max(var(--gramlot-toolbar-thickness,42px), "
                       "calc(max(var(--gramlot-toolbar-control-size,36px), var(--gramlot-touch-target,0px), "
                       "var(--gramlot-field-height,0px)) + 6px)) + 3px) 3px 3px'",
            "region": "^.bottom:={} ? 'bottom' : 'left'",
            "width": "^.bottom:={} ? '100%' : '44px'",
            "height": "^.bottom:={} ? '60px' : '100%'",
        })
        rail = region.menu(id="workspace-rail", class_="gramlot-index-rail", aria_label="Application tools",
                           presentation="bar", orientation="^.bottom:={} ? 'horizontal' : 'vertical'",
                           labelPosition="tooltip", icon_size=24, width="100%", height="100%")
        self.command(rail, "Navigation", "navigation")
        for key, (label, icon) in GALLERIES.items():
            rail.menuline(id=f"workspace-{key}", caption=label, tooltip=label, labelPosition="^.bottom:={} ? 'below' : 'tooltip'",
                          width="^.bottom:={} ? '56px' : '36px'", height="^.bottom:={} ? '48px' : '36px'", icon=icon,
                          checked=f"^.active:={{}} === '{key}'", action="switchGallery", parameters=dict(key=key))
        rail.spacer(flex=1)
        rail.menuline(id="workspace-book", caption="Documentation", tooltip="Documentation", icon="book",
                      width="36px", height="36px", checked="^.active:={} === 'documentation'",
                      action="switchGallery", parameters=dict(key="documentation"))
        self.command(rail, "Inspector", "inspector")
        self.command(rail, "Settings", "settings")
        signed_in = self.request_identity is not None
        rail.menuline(id="workspace-logout", caption="Logout", width="36px", icon="logout", disabled=not signed_in,
                      tooltip="Logout" if signed_in else "Logout · no active login", action="workspaceLogout")

        stack = frame.center.stackContainer(selectedPage="^.active", height="100%", id="gallery-workspace")
        for key, (title, _) in GALLERIES.items():
            pane = stack.contentPane(pageName=key, overflow="hidden")
            pane.iframe(id=f"catalogue-{key}", src=f"^.opened.{key}", title=title,
                        width="100%", height="100%", display="block", border=0)
        manual = stack.contentPane(pageName="documentation", overflow="hidden")
        manual.iframe(id="workspace-manual", src="^.opened.documentation", title="Gramlot documentation",
                      width="100%", height="100%", display="block", border=0)
        frame.center.div("^.error", role="alert", hidden="^.error:={} == null",
                         position="absolute", bottom="0", background="var(--gramlot-surface)")
        frame.dataController(func="mountGalleryWorkspace", _onStart=True)
        frame.dataController(func="catalogueReady", subscribe_galleryReady=True)
        frame.dataController(func="switchLinkedGallery", subscribe_gallerySelection=True)

    def command(self, rail, caption, icon):
        rail.menuline(id=f"workspace-{icon}", caption=caption, width="36px", icon=icon,
                      disabled="^.toolsReady:=!{}", action="workspaceCommand", parameters=dict(topic=f"gallery{caption}"))


def gallery_link(parent, label, *, current, target):
    """Keep a normal public URL for standalone visits and modified clicks."""
    parent.a(label, href=f"/{target}/", target="_top", connect_onclick=f"""
        if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
            && document.referrer === new URL('/{current}/catalogue', location.href).href) {{
            window.gramlot.publish({{topic:'galleryLink', parent:true}}, {{key:'{target}'}});
            event.preventDefault();
        }}
    """)

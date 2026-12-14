from gramlot_examples.gallery import GalleryPage


STAGES = {"idea": "edit", "review": "search", "ready": "confirm"}


class Page(GalleryPage):
    def main(self, root):
        content = root.main(datapath="workspace", class_="example-content stack", max_width="48rem", padding="12px")
        actions = content.menu(presentation="bar", aria_label="Floating window controls")
        actions.menuline(caption="Open floating", action="this.SET('.open', true)")
        actions.menuline(caption="Background counter", action="this.SET('.clicks', (this.GET('.clicks') || 0) + 1)")
        card = content.groupBox(lbl="The page behind the window")
        card.div("^.clicks", mask="Background clicks: {}", role="status")
        card.div("^.title", mask="Shared title: {}")
        window = content.floatingPane(title="Edit document", open="^.open", width="440px", height="300px",
                                  movable=True, resizable=True, collapsible=True, maximizable=True)
        window.frame.left.set_attr(dict(width="44px", background="var(--gramlot-surface-subtle)",
                                        border_right="1px solid var(--gramlot-border)"))
        stages = window.frame.left.menu(presentation="bar", orientation="vertical", labelPosition="tooltip", icon_size=20)
        for stage, icon in STAGES.items():
            stages.menuline(caption=stage.title(), icon=icon,
                            checked=f"^.stage:={{}} === '{stage}'", action=f"this.SET('.stage', '{stage}')")
        toolbar = window.frame.top.menu(presentation="bar", padding="3px 6px",
                                       background="var(--gramlot-surface-subtle)")
        toolbar.menuline(caption="Uppercase title", action="this.SET('.title', this.GET('.title').toUpperCase())")
        fields = window.frame.center.formlet(padding="12px", columns=1, lbl_position="TL", box_c_width="100%")
        fields.textbox(lbl="Title", value="^.title", live=True)
        fields.filteringSelect(lbl="Stage", value="^.stage", values="idea:Idea,review:Review,ready:Ready")
        footer = window.frame.bottom.menu(presentation="bar", padding="3px 6px",
                                         background="var(--gramlot-surface-subtle)")
        footer.spacer(flex=1)
        footer.menuline(caption="Done", action="this.SET('.open', false)")

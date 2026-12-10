from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    devices = ("desktop", "tablet", "phone")

    def main(self, root):
        main_content = root.main(datapath="explorer", padding="1rem")
        main_content.button(icon="palette", icon_color="var(--gramlot-ink)", title="Open catalog", aria_label="Open catalog",
                    action="this.SET('.open', true)")
        window = main_content.floatingPane(title="Catalog", open="^.open", width="min(840px, 94vw)",
                                   height="min(560px, 80dvh)",
                                   closable=True, movable=True, resizable=True)
        center = window.frame.center
        center.set_attr(min_width=0, min_height=0, padding=0, overflow="hidden")
        catalog = center.gramlotCatalog(
            datapath=".catalog", width="100%", height="100%",
        )
        catalog.dataSetter(".components.selectedPath", "buttons.button")

from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    devices = ("desktop", "tablet", "phone")

    def main(self, root):
        main_content = root.main(class_="layout-canvas")
        border = main_content.borderContainer(id="handles-demo", datapath="workspace", height="100%",
                                      max_width="64rem", border="1px solid var(--gramlot-border-control)",
                                      rounded=12)
        surface = "var(--gramlot-surface-subtle)"

        search = border.contentPane(region="top", height="80px", minSize=36, splitter=True,
                                    drawer="^.drawerSearch", drawer_label="Search", drawer_icon="search",
                                    padding="10px", background=surface)
        search.textbox(variant="search", lbl="Search customers", value="^.search", placeholder="Type a name")

        filters = border.contentPane(region="left", width="^.filtersWidth", minSize=70, splitter=True,
                                     drawer="^.drawerFilters", drawer_label="Filters",
                                     padding="10px", background=surface)
        filters.h3("Filters")
        choices = filters.formlet(columns=1)
        choices.checkbox(label="Active only", value="^.active", mode="switch")
        choices.radioButtonText(value="^.delivery", cols=1,
                                values="standard:Standard,express:Express,pickup:Pick up")

        details = border.contentPane(region="right", width="min(180px, 30vw)", minSize=70, splitter=True,
                                     drawer="^.drawerDetails", drawer_label="Details",
                                     padding="10px", background=surface)
        details.h3("Customer details")
        details.textbox(lbl="Customer", value="^.customer", width="100%")

        output = border.contentPane(region="bottom", height="64px", minSize=36, splitter=True,
                                    drawer="^.drawerOutput", drawer_label="Output",
                                    padding="10px", background=surface)
        output.p("^.note", mask="Shared note: {}")

        center = border.contentPane(region="center", padding="16px", background="var(--gramlot-surface)")
        center.h2("Customer workspace")
        center.p("^.customer", mask="Customer: {}")
        center.p("^.delivery", mask="Delivery: {}")
        center.textbox(id="handles-note", lbl="Retained value", value="^.note", width="100%", max_width="18rem")

from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        frame = root.framePane(datapath="customer", height="22rem")
        commands = frame.menu(region="top", presentation="bar", aria_label="Customer commands")
        commands.menuline(caption="Use shipping for billing", icon="copy",
                          action="this.SET('.billing.city', this.GET('.shipping.city'))")

        layout = frame.center.borderContainer(height="100%")
        editor = layout.contentPane(region="center").formlet(columns=1)
        editor.textbox(lbl="Customer name", value="^.name", default="Ada", live=True)
        editor.textbox(lbl="Shipping city", value="^.shipping.city", default="Rome", live=True)

        summary = layout.contentPane(region="bottom", height="9rem", drawer=True,
                                     drawer_label="Summary")
        facts = summary.formlet(columns=1)
        facts.div("^.name", lbl="Customer")
        facts.div("^.shipping.city", lbl="Ship to")
        facts.div("^.billing.city", lbl="Bill to")

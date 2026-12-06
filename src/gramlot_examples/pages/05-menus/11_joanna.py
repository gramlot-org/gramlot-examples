from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        frame = root.framePane(datapath="preview", height="18rem", max_width="40rem")
        bar = frame.top.menu(presentation="bar", aria_label="Customer commands")
        bar.menuline(caption="Save locally", icon="save", disabled="^.locked",
                     action="this.SET('.saved', this.GET('.name'))")
        fields = frame.center.formlet(columns=1)
        fields.textbox(value="^.name", lbl="Customer", live=True, id="theme-name")
        fields.checkbox(value="^.locked", lbl="Disable Save")
        fields.div("^.saved", lbl="Last saved name", id="theme-saved")

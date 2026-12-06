from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack")
        customer = pane.section(datapath="customer", class_="card stack")
        customer.textbox(lbl="Customer name", value="^.name", live=True, id="customer-name")
        customer.p("^.name", id="customer-preview", color="^ui.accent")
        customer.p("^.city", id="customer-city")
        pane.colorpicker(lbl="Accent", value="^ui.accent", default="#2563eb", id="accent")

        draft = pane.section(datapath="draft", class_="card stack")
        draft.h2("Try an empty form")
        fields = draft.formlet(col_min_width="14rem")
        fields.textbox(lbl="Draft name", value="^.name", default="", live=True, id="draft-name")
        fields.textbox(lbl="Draft city", value="^.city", default="", live=True, id="draft-city")
        actions = draft.menu(presentation="bar")
        actions.menuline(caption="Play · fill sample", id="fill-sample", action="playSample")
        actions.menuline(caption="Clear draft", id="clear-draft", action="clearSample")
        draft.dataController(
            "this.SET('.city', sample.getItem('city')); this.SET('ui.playSample', null);",
            sample="^ui.playSample", _if="sample", _delay=300)
        draft.p("^.name", id="draft-preview")

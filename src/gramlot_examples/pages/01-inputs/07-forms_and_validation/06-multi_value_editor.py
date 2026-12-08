from genro_bag import Bag
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    devices = ("desktop", "tablet", "phone")

    def main(self, root):
        main_content = root.main(datapath="counter", class_="example-page stack", max_width="54rem")
        main_content.dataSetter(".props", None, caption="Add a book", variant="primary", disabled=False)
        main_content.dataSetter(".score", Bag(dict(title="Books read", count=12, accent="#39866d")))

        preview = main_content.section(class_="card", display="flex", flex_wrap="wrap", gap="1rem",
                               justify_content="space-between", align_items="center")
        summary = preview.div(display="flex", gap="1rem", align_items="center", min_width=0)
        summary.div(width=".45rem", height="3rem", border_radius="1rem", flex_shrink=0,
                    background_color="^.score.accent", aria_hidden="true")
        text = summary.div(min_width=0, overflow_wrap="anywhere")
        text.div("^.score.title", color="var(--gramlot-text-secondary)")
        text.strong("^.score.count", id="score-count", font_size="2rem", aria_live="polite")
        preview.button("^.props?caption", id="add-item", variant="^.props?variant", disabled="^.props?disabled",
                       action="this.SET('.score.count', this.GET('.score.count') + 1)")

        editors = main_content.div(class_="grid", align_items="start",
                           grid_template_columns="repeat(auto-fit, minmax(min(100%, 22rem), 1fr))")
        self.button_editor(editors.section(class_="card stack", min_width=0))
        self.score_editor(editors.section(class_="card stack", min_width=0))
        main_content.p("Remove Disabled with ×. Choose disabled from the suggestions and press + to restore it.",
               color="var(--gramlot-text-secondary)")

    def button_editor(self, pane):
        pane.h3("Button attributes")
        fields = Bag()
        fields.set_item("caption", None, label="Caption", dtype="T")
        fields.set_item("variant", None, label="Variant", dtype="T", widget="filteringSelect",
                        values="standard:Standard,primary:Primary,secondary:Secondary,quiet:Quiet")
        fields.set_item("disabled", None, label="Disabled", dtype="B")
        pane.dataSetter(".buttonFields", fields)
        pane.multiValueEditor(storepath=".props", rowMode="attributes", fields="^.buttonFields")

    def score_editor(self, pane):
        pane.h3("Counter values")
        fields = Bag()
        fields.set_item("title", None, label="Title", dtype="T")
        fields.set_item("count", None, label="Count", dtype="L")
        fields.set_item("accent", None, label="Accent", dtype="T", widget="colorpicker")
        pane.dataSetter(".scoreFields", fields)
        pane.multiValueEditor(storepath=".score", rowMode="values", fields="^.scoreFields")

from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    locale = "it-IT"
    time_zone = "Europe/Rome"

    def main(self, root):
        main_content = root.main(class_="example-page stack", datapath="transforms")
        sizes = main_content.groupBox(lbl="1. A number becomes a CSS length")
        sizes.numberTextBox(lbl="Width in pixels", id="width-input", value="^.width", live=True)
        sizes.div("Width", id="width-preview", width="^.width:{}px", background_color="#456bc4", color="white")
        state = main_content.groupBox(lbl="2. A boolean becomes another boolean")
        state.checkbox(lbl="Draft: allow editing", id="draft-input", value="^.draft")
        state.textbox(lbl="Name", id="name-input", value="^.name", readonly="^.draft:=!{}")
        display = main_content.groupBox(lbl="3. Format a number, then wrap the text")
        display.numberTextBox(lbl="Amount", id="amount-input", value="^.amount", live=True)
        display.p("^.amount", id="amount-display", format="0.00", mask="Total: {} €")
        display.p("Amount tooltip", id="amount-title", title="^.amount:=_F({}, {pattern: '0.00', mask: '{} €'})")

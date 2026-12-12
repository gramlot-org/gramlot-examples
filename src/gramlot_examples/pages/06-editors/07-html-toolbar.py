from gramlot import Page as BasePage


class Page(BasePage):
    def main(self, root):
        main_content = root.main(datapath="htmlToolbar", padding="24px", class_="example-page stack")
        main_content.checkbox(value="^.readonly", label="Read only", default=False)
        editor = main_content.htmlEditor(value="^.letter", readonly="^.readonly", height="360px", canvas_id="letter-editor")
        footer = editor.bottom.menu(presentation="bar", aria_label="Letter tools")
        footer.menuline("htmlEditor:find", id="letter-find")
        footer.menuline("htmlEditor:selectall", id="letter-selectall")
        main_content.h3("Own toolbar")
        notes = main_content.htmlEditor(value="^.notes", toolbar=False, height="180px", canvas_id="notes-editor")
        bar = notes.top.menu(presentation="bar", aria_label="Notes toolbar", labelPosition="tooltip")
        bar.menuline("htmlEditor:bold", id="notes-bold")
        bar.menuline("htmlEditor:italic", id="notes-italic")
        bar.menuline("htmlEditor:ul", id="notes-ul")
        main_content.h3("Live HTML in Data")
        main_content.pre("^.letter", white_space="pre-wrap", id="live-letter")

from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        demo = root.main(class_="example-page stack", datapath="notebook")
        demo.dataSetter(".page", "notes")
        demo.p("Write a note, switch pages and come back. All three controls follow the same Stack.")
        frame = demo.framePane(height="19rem")
        frame.top.menu(presentation="bar", slots="home,|,stackButtons,*,current")
        pages = frame.center.stackContainer(selectedPage="^.page")
        notes = pages.contentPane(pageName="notes", title="Notes", padding="1rem")
        notes.p("This bar finds its nearest parent Stack.")
        notes.menu(presentation="bar", slots="parentStackButtons")
        notes.textbox(lbl="Note", value="^.note", live=True)
        review = pages.contentPane(pageName="review", title="Review", padding="1rem")
        review.p("Your note")
        review.p("^.note")
        scratch = pages.contentPane(pageName="draft", title="Draft", padding="1rem",
                                    closable=True, onClose='return "Close the Draft page?"')
        scratch.p("Close Draft with the cross. Home and the current page name stay in the bar.")
        demo.p("Standalone control linked by Source reference")
        demo.stackButtons(stack=pages)

    def slot_home(self, bar):
        bar.menuline(group=True).button("Home", action="this.SET('.page', 'notes')")

    def slot_current(self, bar):
        bar.menuline(group=True).span("^.page")

from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="exchange")
        form = pane.formlet(class_="card", col_min_width="14rem", datapath=".record")
        form.textbox(lbl="Name", id="name", value="^.name")
        form.numberTextBox(lbl="Seats", id="seats", dtype="L", value="^.seats")
        form.checkbox(label="Confirmed", id="confirmed", value="^.confirmed")
        actions = pane.menu(presentation="bar")
        for label, method in (("Inspect types", "inspect"), ("Save TYTX", "save"),
                              ("Restore TYTX", "restore"), ("Export JSON", "exportJson"),
                              ("Export XML", "exportXml"), ("Preview email text", "previewMail")):
            actions.menuline(caption=label, id=method, action=method)
        pane.p("^.status", id="status")
        pane.pre("^.types", id="types")
        pane.pre("^.mail", id="mail")

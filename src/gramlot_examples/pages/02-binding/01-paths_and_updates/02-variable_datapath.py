from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack")
        pane.filteringSelect(lbl="Record", id="record", value="^current", default='people.ada',
            values="people.ada:Ada Lovelace,people.alan:Alan Turing,people.grace:Grace Hopper")

        card = pane.article(datapath="^current", class_="card stack")
        card.h2("^.name", id="name")
        card.p("^.field", id="field")
        card.p("^.born", id="born", class_="muted")
        card.textbox(lbl="Edit the name of this record", value="^.name", id="name-field")
        pane.p("^current", id="current", class_="muted")

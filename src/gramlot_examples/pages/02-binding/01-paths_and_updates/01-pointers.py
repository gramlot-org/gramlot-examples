from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack")
        pane.h1("^settings.caption", id="caption")
        pane.p("^settings.intro", class_="muted")

        settings = pane.section(datapath="settings", nodeId="settings", class_="card stack")
        settings.h2("Relative pointers")
        settings.html_label("Caption", for_="caption-field")
        settings.input(value="^.caption", id="caption-field")
        settings.p("=.caption", id="first-caption", title="Read once with =: it does not follow the field.")

        person = pane.section(datapath="person", formId="person", class_="card stack")
        person.h2("Symbolic and attribute pointers")
        facts = person.formlet(columns=2, col_min_width="12rem")
        facts.div("^#settings.caption", lbl="#settings.caption", id="symbolic")
        facts.div("^#FORM.name", lbl="#FORM.name", id="form-name")
        facts.div("^.name?role", lbl=".name?role", id="role")
        person.html_label("Role", for_="role-field")
        person.input(value="^.name?role", id="role-field")

        anchor = pane.section(datapath="contexts", _anchor=True, class_="card stack")
        anchor.h2("An anchor outside a nested context")
        child = anchor.div(datapath=".child")
        child.p("^.name", id="local-name")
        child.p("^#ANCHOR.name", id="anchor-name")
        child.p("^.#parent.name", id="parent-name")

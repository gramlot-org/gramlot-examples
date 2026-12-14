from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack")
        pane.h1("^settings.caption", id="caption")
        pane.p("^settings.intro", class_="muted")

        settings = pane.groupBox(lbl="Relative pointers", datapath="settings", nodeId="settings")
        settings.textbox(lbl="Caption", value="^.caption", id="caption-field")
        settings.p("=.caption", id="first-caption", title="Read once with =: it does not follow the field.")

        person = pane.groupBox(lbl="Symbolic and attribute pointers", datapath="person", formId="person")
        facts = person.formlet(columns=2, col_min_width="12rem")
        facts.div("^#settings.caption", lbl="#settings.caption", id="symbolic")
        facts.div("^#FORM.name", lbl="#FORM.name", id="form-name")
        facts.div("^.name?role", lbl=".name?role", id="role")
        person.textbox(lbl="Role", value="^.name?role", id="role-field")

        anchor = pane.groupBox(lbl="An anchor outside a nested context", datapath="contexts", _anchor=True)
        child = anchor.div(datapath=".child")
        child.p("^.name", id="local-name")
        child.p("^#ANCHOR.name", id="anchor-name")
        child.p("^.#parent.name", id="parent-name")

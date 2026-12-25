from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        main_content = root.main(class_="example-page stack", datapath="buttons")
        main_content.checkbox(lbl="Ask before running", id="confirm-needed", value="^.confirm")
        main_content.button("Run action", id="action", name="=.name",
                            action="this.SET('.result', 'Hello ' + name)")
        main_content.button("Ask for a name", id="action-ask", name="=.name",
                            action="this.SET('.result', 'Hello ' + name)",
                            ask=dict(title="Greeting", fields=[dict(name="name", lbl="Name", required=True)]))
        main_content.button("Conditional action", id="conditional-action", name="=.name", confirm_needed="=.confirm",
                            action="this.SET('.result', 'Hello ' + name)", ask="Send this greeting?",
                            _ask_if="confirm_needed")
        main_content.formlet().textbox(lbl="Recipient", value="^.name", live=True)
        main_content.button("Conditional controller", id="conditional-controller").dataController(
            func="greet", name="=.name", confirm_needed="=.confirm",
            _ask=dict(title="Greeting for {name}", msg="Send a greeting to {name}?", _if="confirm_needed"))
        main_content.button("Conditional fields", id="conditional-fields", name="=.name", confirm_needed="=.confirm",
                            action="this.SET('.result', 'Hello ' + name)",
                            ask=dict(title="Greeting", _if="confirm_needed", fields=[dict(name="name", lbl="Name")]))
        main_content.button("Legacy askIf", id="legacy-askif", name="=.name",
                            action="this.SET('.result', 'Hello ' + name)",
                            ask=dict(msg="askIf=false alone still asks in legacy semantics.", askIf="false"))
        main_content.p("No action yet::[en]", hidden="^.result:=!!{}")
        main_content.p("^.result", id="result", hidden="^.result:=!{}")
        main_content.h2("Pass the element, without looking up an ID::[en]")
        target = main_content.p("Original text::[en]", id="reference-target")
        main_content.button("Use Source reference", id="source-reference").dataController(func="changeSource", target=target)
        main_content.button("Read DOM reference", id="dom-reference").dataController(
            func="describeDom", target=target)
        main_content.p("^.reference", id="reference-result")

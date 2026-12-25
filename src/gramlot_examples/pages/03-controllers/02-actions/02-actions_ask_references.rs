use gramlot_rust_server::{
    kw,
    recipe::{El, Pane, SourceReference},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let target_1 = SourceReference::new();

    let mut page = Vec::new();
    let mut page_main = page.main(kw! { class: "example-page stack", datapath: "buttons" });
    page_main.checkbox(kw! { lbl: "Ask before running", id: "confirm-needed", value: "^.confirm" });
    page_main
        .button(
            kw! { id: "action", name: "=.name", action: "this.SET('.result', 'Hello ' + name)" },
        )
        .set_text("Run action");
    page_main.button(kw! {
        id: "action-ask", name: "=.name", action: "this.SET('.result', 'Hello ' + name)",
        ask: json!({"title":"Greeting","fields":[{"name":"name","lbl":"Name","required":true}]}),
    }).set_text("Ask for a name");
    page_main
        .button(kw! {
            id: "conditional-action", name: "=.name", confirm_needed: "=.confirm",
            action: "this.SET('.result', 'Hello ' + name)", ask: "Send this greeting?",
            _ask_if: "confirm_needed",
        })
        .set_text("Conditional action");
    page_main.formlet(kw! {}).textbox(kw! { lbl: "Recipient", value: "^.name", live: true });
    let mut button = page_main.button(kw! { id: "conditional-controller" });
    button.set_text("Conditional controller");
    button.dataController(kw! {
        func: "greet", name: "=.name", confirm_needed: "=.confirm",
        _ask: json!({"title":"Greeting for {name}","msg":"Send a greeting to {name}?","_if":"confirm_needed"}),
    });
    page_main.button(kw! {
        id: "conditional-fields", name: "=.name", confirm_needed: "=.confirm",
        action: "this.SET('.result', 'Hello ' + name)",
        ask: json!({"title":"Greeting","_if":"confirm_needed","fields":[{"name":"name","lbl":"Name"}]}),
    }).set_text("Conditional fields");
    page_main
        .button(kw! {
            id: "legacy-askif", name: "=.name",
            action: "this.SET('.result', 'Hello ' + name)",
            ask: json!({"msg":"askIf=false alone still asks in legacy semantics.","askIf":"false"}),
        })
        .set_text("Legacy askIf");
    page_main.p(kw! { hidden: "^.result:=!!{}" }).set_text("No action yet::[en]");
    page_main.p(kw! { id: "result", hidden: "^.result:=!{}" }).set_text("^.result");
    page_main
        .h2(kw! {})
        .set_text("Pass the element, without looking up an ID::[en]");
    page_main
        .p(kw! { id: "reference-target" })
        .with_reference(&target_1)
        .set_text("Original text::[en]");
    let mut button_2 = page_main.button(kw! { id: "source-reference" });
    button_2.set_text("Use Source reference");
    button_2.dataController(kw! { func: "changeSource", target: target_1.node_attr() });
    let mut button_3 = page_main.button(kw! { id: "dom-reference" });
    button_3.set_text("Read DOM reference");
    button_3.dataController(kw! { func: "describeDom", target: target_1.node_attr() });
    page_main
        .p(kw! { id: "reference-result" })
        .set_text("^.reference");
    page
}

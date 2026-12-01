use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack" });
    pane.h1(kw! { id: "caption" }).set_text("^settings.caption");
    pane.p(kw! { class: "muted" }).set_text("^settings.intro");
    let mut settings =
        pane.section(kw! { datapath: "settings", nodeId: "settings", class: "card stack" });
    settings.h2(kw! {}).set_text("Relative pointers");
    settings
        .html_label(kw! { r#for: "caption-field" })
        .set_text("Caption");
    settings.input(kw! { value: "^.caption", id: "caption-field" });
    settings
        .p(kw! { id: "first-caption", title: "Read once with =: it does not follow the field." })
        .set_text("=.caption");
    let mut person =
        pane.section(kw! { datapath: "person", formId: "person", class: "card stack" });
    person
        .h2(kw! {})
        .set_text("Symbolic and attribute pointers");
    let mut facts = person.formlet(kw! { columns: 2, col_min_width: "12rem" });
    facts.div(kw! { lbl: "#settings.caption", id: "symbolic" })
        .set_text("^#settings.caption");
    facts.div(kw! { lbl: "#FORM.name", id: "form-name" }).set_text("^#FORM.name");
    facts.div(kw! { lbl: ".name?role", id: "role" }).set_text("^.name?role");
    person
        .html_label(kw! { r#for: "role-field" })
        .set_text("Role");
    person.input(kw! { value: "^.name?role", id: "role-field" });
    let mut anchor = pane.section(kw! { datapath: "contexts", _anchor: true, class: "card stack" });
    anchor
        .h2(kw! {})
        .set_text("An anchor outside a nested context");
    let mut child = anchor.div(kw! { datapath: ".child" });
    child.p(kw! { id: "local-name" }).set_text("^.name");
    child.p(kw! { id: "anchor-name" }).set_text("^#ANCHOR.name");
    child
        .p(kw! { id: "parent-name" })
        .set_text("^.#parent.name");
    page
}

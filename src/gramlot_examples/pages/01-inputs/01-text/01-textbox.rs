use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut options = page.details(kw! { max_width: "32rem" });
    options
        .summary(kw! {})
        .set_text("Options · labels and editing");
    let mut formlet = options.formlet(kw! { class: "stack", width: "100%", max_width: "24rem" });
    formlet
        .html_label(kw! { r#for: "position" })
        .set_text("Label position");
    let mut position = formlet.select(kw! {
        id: "position", value: "^position", width: "8rem", max_width: "100%",
        default: "TL",
    });
    for v in ["TL", "TC", "TR", "L", "R", "BL", "BC", "BR"] {
        position.option(kw! { value: v }).set_text(v);
    }
    formlet.checkbox(
        kw! { value: "^live", lbl: "Editing", label: "Update while typing", default: true },
    );
    formlet.checkbox(kw! { value: "^readonly", lbl: "State", label: "Read only", default: false });
    let mut div = page.div(kw! {
        display: "grid", gap: "12px", max_width: "56rem",
        grid_template_columns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
    });
    let mut html = div.section(kw! { class: "card stack", min_width: 0 });
    html.h2(kw! {}).set_text("HTML tags");
    html.input(kw! {
        id: "customer-html", r#type: "text", value: "^customer", lbl: "Customer",
        lbl_position: "^position", live: "^live", readonly: "^readonly",
        placeholder: "Enter a name", width: "100%", box_c_width: "100%",
    });
    html.html_button(kw! {
        id: "clear-html", r#type: "button", connect_onclick: "this.SET('customer', '')",
    })
    .set_text("Clear name");
    let mut fields = div.formlet(kw! { class: "card stack", min_width: 0, width: "100%" });
    fields.h2(kw! {}).set_text("Gramlot components");
    fields.textbox(kw! {
        id: "customer", value: "^customer", lbl: "Customer", lbl_position: "^position",
        live: "^live", readonly: "^readonly", placeholder: "Enter a name",
        box_c_width: "100%",
    });
    fields.textbox(kw! {
        id: "customer-copy", value: "^customer", lbl: "Same customer", live: "^live",
        readonly: "^readonly",
    });
    fields
        .button(kw! { id: "clear-component", action: "this.SET('customer', '')" })
        .set_text("Clear name");
    page.h2(kw! {}).set_text("Shared Data");
    page.p(kw! { id: "customer-value" }).set_text("^customer");
    page
}

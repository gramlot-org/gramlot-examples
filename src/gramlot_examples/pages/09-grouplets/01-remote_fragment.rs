use gramlot_rust_server::{kw, recipe::Pane};
use gramlot_rust_server::{recipe::El, Source};
use serde_json::Value;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "grouplet-demo", datapath: "customer" });
    let mut toolbar = main_content.div(kw! { class: "demo-toolbar" });
    toolbar
        .html_label(kw! { r#for: "customer-kind" })
        .set_text("Customer type");
    let mut choice = toolbar.select(kw! { id: "customer-kind", value: "^.kind" });
    choice
        .option(kw! { value: "person" })
        .set_text("Private customer");
    choice.option(kw! { value: "company" }).set_text("Company");
    toolbar
        .span(kw! { class: "demo-badge" })
        .set_text("Draft held in this page");
    let mut workspace = main_content.div(kw! { class: "demo-workspace" });
    workspace.grouplet(kw! {
        id: "customer-fields", remote: "customer_fields", remote_kind: "^.kind",
        class: "demo-panel",
    });
    let mut summary = workspace.aside(kw! { class: "demo-panel demo-summary" });
    summary.h2(kw! {}).set_text("Contact preview");
    summary
        .strong(kw! { id: "customer-email-summary" })
        .set_text("^.email");
    summary
        .p(kw! { id: "customer-phone-summary" })
        .set_text("^.phone");
    summary
        .p(kw! { id: "customer-notes-summary" })
        .set_text("^.notes");
    page
}

fn customer_fields(params: &Value) -> Result<Vec<El>, String> {
    let kind = params["kind"].as_str().ok_or("Expected kind")?;
    let (title, identity) = match kind {
        "person" => (
            "Private customer",
            [("first_name", "First name"), ("last_name", "Last name")],
        ),
        "company" => (
            "Company",
            [("company", "Company name"), ("vat", "VAT number")],
        ),
        other => return Err(format!("Unknown customer type: {other}")),
    };

    let mut page = Vec::new();
    page.h2(kw! { id: "customer-section-title" })
        .set_text(title);
    let mut fields = page.formlet(kw! { columns: 2 });
    for (name, label) in identity
        .into_iter()
        .chain([("email", "Email"), ("phone", "Phone")])
    {
        fields.textbox(kw! {
            value: format!("^.{name}"), lbl: label, id: format!("customer-{name}"),
            live: true,
        });
    }
    page.textbox(kw! { value: "^.notes", lbl: "Contact notes", id: "customer-notes", live: true });
    Ok(page)
}

pub const SOURCES: &[Source] = &[Source {
    name: "customer_fields",
    build: customer_fields,
}];

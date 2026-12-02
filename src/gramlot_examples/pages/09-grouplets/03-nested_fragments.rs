use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
    Source,
};
use serde_json::Value;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "grouplet-demo", datapath: "visit" });
    let mut toolbar = main_content.div(kw! { class: "demo-toolbar" });
    toolbar
        .button(
            kw! { id: "reload-site", action: "this.SET('.revision', this.GET('.revision') + 1)" },
        )
        .set_text("Reload site section");
    toolbar
        .span(kw! { class: "demo-badge" })
        .set_text("Draft held in this page");
    main_content.grouplet(kw! {
        id: "site-dossier", datapath: ".site", remote: "site_profile",
        remote_revision: "^visit.revision", class: "demo-panel",
    });
    let mut summary = main_content.section(kw! { class: "demo-panel demo-summary" });
    summary.h2(kw! {}).set_text("Visit briefing");
    summary
        .strong(kw! { id: "site-summary" })
        .set_text("^.site.name");
    summary
        .p(kw! { id: "contact-summary" })
        .set_text("^.site.contact.name");
    summary
        .p(kw! { id: "phone-summary" })
        .set_text("^.site.contact.phone");
    summary
        .p(kw! { id: "street-summary" })
        .set_text("^.site.address.street");
    summary
        .p(kw! { id: "city-summary" })
        .set_text("^.site.address.city");
    summary
        .p(kw! { id: "instructions-summary" })
        .set_text("^.site.instructions");
    page
}

fn site_profile(params: &Value) -> Result<Vec<El>, String> {
    let revision = params["revision"].as_i64().ok_or("Expected revision")?;

    let mut page = Vec::new();
    page.h2(kw! {}).set_text("Site details");
    page.p(kw! { id: "site-revision", class: "demo-caption" })
        .set_text(format!("Section loaded · revision {}", revision));
    page.textbox(kw! { value: "^.name", lbl: "Site name", id: "site-name", live: true });
    let mut columns = page.div(kw! { class: "demo-addresses" });
    columns.grouplet(kw! {
        id: "site-contact", datapath: ".contact", remote: "contact_fields",
        class: "demo-subsection",
    });
    columns.grouplet(kw! {
        id: "site-address", datapath: ".address", remote: "address_fields",
        class: "demo-subsection",
    });
    page.textbox(kw! {
        value: "^.instructions", lbl: "Access instructions", id: "site-instructions",
        live: true,
    });
    Ok(page)
}

fn contact_fields(_params: &Value) -> Result<Vec<El>, String> {
    let mut nodes = Vec::new();
    nodes.h3(kw! {}).set_text("On-site contact");
    for (name, label) in [
        ("name", "Full name"),
        ("role", "Role"),
        ("email", "Email"),
        ("phone", "Phone"),
    ] {
        nodes.textbox(kw! {
            value: format!("^.{}", name), lbl: label, id: format!("contact-{}", name),
            live: true,
        });
    }
    Ok(nodes)
}

fn address_fields(_params: &Value) -> Result<Vec<El>, String> {
    let mut nodes = Vec::new();
    nodes.h3(kw! {}).set_text("Site address");
    for (name, label) in [
        ("street", "Street and number"),
        ("city", "City"),
        ("zip", "Postal code"),
        ("country", "Country"),
    ] {
        nodes.textbox(kw! {
            value: format!("^.{}", name), lbl: label, id: format!("site-{}", name),
            live: true,
        });
    }
    Ok(nodes)
}

pub const SOURCES: &[Source] = &[
    Source {
        name: "site_profile",
        build: site_profile,
    },
    Source {
        name: "contact_fields",
        build: contact_fields,
    },
    Source {
        name: "address_fields",
        build: address_fields,
    },
];

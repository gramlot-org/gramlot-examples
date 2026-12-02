use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "choice" });
    let mut work = pane.div(kw! { class: "grid lesson-workbench" });
    let mut options = work.fieldset(kw! { class: "card stack" });
    options.legend(kw! {}).set_text("Options");
    for (key, label) in [("newsletter", "Newsletter"), ("invoice", "Paper invoice")] {
        let mut div = options.div(kw! {});
        div.input(kw! { r#type: "checkbox", value: format!("^.{}", key), id: key });
        div.html_label(kw! { r#for: key }).set_text(label);
    }
    let mut plans = work.fieldset(kw! { class: "card stack" });
    plans.legend(kw! {}).set_text("Plan");
    for (key, label) in [("basic", "Basic"), ("plus", "Plus"), ("team", "Team")] {
        let mut div_2 = plans.div(kw! {});
        div_2.input(
            kw! { r#type: "radio", group: "plan", value: format!("^.plan.{}", key), id: key },
        );
        div_2.html_label(kw! { r#for: key }).set_text(label);
    }
    let mut values = work.section(kw! { class: "card stack" });
    values.h2(kw! {}).set_text("The Data");
    let mut facts = values.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for key in [
        "newsletter",
        "invoice",
        "plan.basic",
        "plan.plus",
        "plan.team",
    ] {
        facts.div(kw! { lbl: key, id: format!("out-{}", key.replace(".", "-")) })
            .set_text(format!("^.{}", key));
    }
    page
}

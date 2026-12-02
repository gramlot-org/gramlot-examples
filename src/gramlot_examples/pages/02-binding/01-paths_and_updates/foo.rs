use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack" });
    let mut customer = pane.section(kw! { datapath: "customer", class: "card stack" });
    customer.textbox(kw! { lbl: "Customer name", value: "^.name", live: true, id: "customer-name" });
    customer
        .p(kw! { id: "customer-preview", color: "^ui.accent" })
        .set_text("^.name");
    customer.p(kw! { id: "customer-city" }).set_text("^.city");
    pane.colorpicker(kw! { lbl: "Accent", value: "^ui.accent", default: "#2563eb", id: "accent" });
    let mut draft = pane.section(kw! { datapath: "draft", class: "card stack" });
    draft.h2(kw! {}).set_text("Try an empty form");
    let mut fields = draft.formlet(kw! { col_min_width: "14rem" });
    fields.textbox(kw! { lbl: "Draft name", value: "^.name", default: "", live: true, id: "draft-name" });
    fields.textbox(kw! { lbl: "Draft city", value: "^.city", default: "", live: true, id: "draft-city" });
    let mut actions = draft.menu(kw! { presentation: "bar" });
    actions.menuline(kw! { caption: "Play · fill sample", id: "fill-sample", action: "playSample" });
    actions.menuline(kw! { caption: "Clear draft", id: "clear-draft", action: "clearSample" });
    draft.dataController(kw! {
        script: "this.SET('.city', sample.getItem('city')); this.SET('ui.playSample', null);",
        sample: "^ui.playSample", _if: "sample", _delay: 300,
    });
    draft.p(kw! { id: "draft-preview" }).set_text("^.name");
    page
}

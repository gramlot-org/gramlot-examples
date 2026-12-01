use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack", datapath: "clicks" });
    let mut form = main_content.form(kw! { class: "card stack" });
    form.html_label(kw! { r#for: "native-value" })
        .set_text("Native value");
    form.input(kw! { id: "native-value", value: "Original" });
    form.html_button(kw! { r#type: "reset", width: "fit-content", id: "native-reset" })
        .set_text("Native reset");
    main_content
        .button(kw! {
            id: "immediate",
            action: "this.SET('.count', _counter); this.SET('.runs', this.GET('.runs') + 1)",
        })
        .set_text("Immediate action");
    main_content
        .button(kw! {
            id: "delayed", _delay: 600,
            action: "this.SET('.count', _counter); this.SET('.runs', this.GET('.runs') + 1)",
        })
        .set_text("Delayed action");
    let mut button = main_content.button(kw! { id: "delayed-controller", _delay: 600 });
    button.set_text("Delayed controller");
    button.dataController(kw! { func: "countBurst" });
    main_content
        .button(kw! {
            id: "delayed-ask", _delay: 600,
            action: "this.SET('.count', _counter); this.SET('.runs', this.GET('.runs') + 1)",
            ask: "Run this group of clicks?",
        })
        .set_text("Delayed confirmation");
    main_content
        .html_label(kw! { r#for: "count" })
        .set_text("Clicks");
    main_content.output(kw! { id: "count" }).set_text("^.count");
    main_content
        .html_label(kw! { r#for: "runs" })
        .set_text("Executions");
    main_content.output(kw! { id: "runs" }).set_text("^.runs");
    page
}

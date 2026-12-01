use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack", datapath: "transforms" });
    let mut sizes = main_content.section(kw! { class: "card stack" });
    sizes
        .h2(kw! {})
        .set_text("1. A number becomes a CSS length");
    sizes
        .html_label(kw! { r#for: "width-input" })
        .set_text("Width in pixels");
    sizes.input(kw! { id: "width-input", r#type: "number", value: "^.width", live: true });
    sizes
        .div(kw! {
            id: "width-preview", width: "^.width:{}px", background_color: "#456bc4",
            color: "white",
        })
        .set_text("Width");
    let mut state = main_content.section(kw! { class: "card stack" });
    state
        .h2(kw! {})
        .set_text("2. A boolean becomes another boolean");
    state
        .html_label(kw! { r#for: "draft-input" })
        .set_text("Draft: allow editing");
    state.input(kw! { id: "draft-input", r#type: "checkbox", value: "^.draft" });
    state
        .html_label(kw! { r#for: "name-input" })
        .set_text("Name");
    state.input(kw! { id: "name-input", value: "^.name", readonly: "^.draft:=!{}" });
    let mut display = main_content.section(kw! { class: "card stack" });
    display
        .h2(kw! {})
        .set_text("3. Format a number, then wrap the text");
    display
        .html_label(kw! { r#for: "amount-input" })
        .set_text("Amount");
    display.input(kw! { id: "amount-input", r#type: "number", value: "^.amount", live: true });
    display
        .p(kw! { id: "amount-display", format: "0.00", mask: "Total: {} €" })
        .set_text("^.amount");
    display
        .p(kw! {
            id: "amount-title", title: "^.amount:=_F({}, {pattern: '0.00', mask: '{} €'})",
        })
        .set_text("Amount tooltip");
    page
}

use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack", datapath: "transforms" });
    let mut sizes = main_content.groupBox(kw! { lbl: "1. A number becomes a CSS length" });
    sizes.numberTextBox(kw! { lbl: "Width in pixels", id: "width-input", value: "^.width", live: true });
    sizes
        .div(kw! {
            id: "width-preview", width: "^.width:{}px", background_color: "#456bc4",
            color: "white",
        })
        .set_text("Width");
    let mut state = main_content.groupBox(kw! { lbl: "2. A boolean becomes another boolean" });
    state.checkbox(kw! { lbl: "Draft: allow editing", id: "draft-input", value: "^.draft" });
    state.textbox(kw! { lbl: "Name", id: "name-input", value: "^.name", readonly: "^.draft:=!{}" });
    let mut display = main_content.groupBox(kw! { lbl: "3. Format a number, then wrap the text" });
    display.numberTextBox(kw! { lbl: "Amount", id: "amount-input", value: "^.amount", live: true });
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

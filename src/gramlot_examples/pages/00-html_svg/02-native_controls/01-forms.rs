use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    page.input(kw! { r#type: "text", value: "Ada", lbl: "Name", box_width: "min(100%, 28rem)" });
    let mut div = page.div(kw! {
        lbl: "Summary", box_width: "min(100%, 28rem)", box_padding: "16px",
        box_border: "1px solid var(--gramlot-border)", box_border_radius: "8px",
    });
    div.p(kw! {})
        .set_text("An HTML element can contain other elements.");
    page.html_button(kw! { r#type: "button" })
        .set_text("Continue");
    page
}

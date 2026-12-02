use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut section = page.section(kw! {
        padding: "16px", border_radius: "8px",
        background: "var(--gramlot-surface-subtle)",
    });
    section
        .h2(kw! { color: "var(--gramlot-action)" })
        .set_text("Learning topics");
    let mut list = section.ul(kw! {});
    for name in ["HTML", "SVG", "Data"] {
        list.li(kw! {}).set_text(name);
    }
    page
}

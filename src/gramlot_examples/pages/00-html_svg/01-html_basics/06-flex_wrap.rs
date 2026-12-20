use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut line = page.div(kw! { display:"flex", flex_wrap:"wrap", gap:"1rem" });
    for name in ["North", "Central", "South"] {
        line.div(
            kw! { flex:"1 1 12rem", padding:"1rem", background:"whitesmoke", color: "black" },
        )
        .set_text(name);
    }
    page
}

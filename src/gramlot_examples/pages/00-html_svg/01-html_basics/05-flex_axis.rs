use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    page.filteringSelect(
        kw! { lbl:"Direction", values:"row:Row,column:Column", value:"^axis", default:"row" },
    );
    let mut line =
        page.div(kw! { display:"flex", flex_direction:"^axis", align_items:"center", gap:"1rem" });
    line.strong(kw! {}).set_text("Title");
    line.span(kw! {}).set_text("Description");
    page
}

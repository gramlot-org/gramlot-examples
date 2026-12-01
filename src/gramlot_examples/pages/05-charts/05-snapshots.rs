use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    page.chartPane(kw! {
        storepath: "sales.rows", configpath: "sales.chart", id: "sales-chart",
        height: "560px",
    });
    page
}

use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { datapath: "sample", max_width: "48rem" });
    for seller in ["John", "Mark", "Fred"] {
        pane.button(kw! { action: "addSet", seller: seller })
            .set_text(format!("{}{}", "Add ", seller));
    }
    let mut filters = pane.groupBox(kw! { lbl: "Set filter" });
    for (label, names) in [
        ("Tutti", ""),
        ("John", "John"),
        ("John e Fred", "John,Fred"),
    ] {
        filters
            .button(kw! { action: "filterSets", names: names })
            .set_text(label);
    }
    let mut frame = pane.frameGrid(kw! {
        storepath: ".customers", structpath: ".structure", rowMode: "attributes",
        searchOn: "Customer:name", height: "280px", grid_id: "customer-sets",
        grid_setFilter: "^.setFilter",
    });
    frame.grid();
    for seller in ["John", "Mark", "Fred"] {
        pane.code(kw! { lbl: seller })
            .set_text(format!("{}{}", "^.sets.", seller.to_lowercase()));
    }
    page
}

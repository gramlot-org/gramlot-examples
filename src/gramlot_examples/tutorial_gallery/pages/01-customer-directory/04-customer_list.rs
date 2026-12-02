use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut directory = root.contentPane(kw! { datapath: "directory" });
    let mut grid = directory.grid(kw! { storepath: ".customers", rowMode: "values", height: "12rem",
        selectionMode: "single", selectedRowData: "^.selected" });
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "name", name: "Customer", width: "11rem" });
    columns.column(kw! { field: "shipping", name: "Shipping city", width: "10rem" });

    let mut details = directory.formlet(kw! { datapath: ".selected", col_min_width: "12rem" });
    details.div(kw! { lbl: "Customer" }).set_text("^.name");
    details.div(kw! { lbl: "Shipping city" }).set_text("^.shipping");
    details.div(kw! { lbl: "Billing city" }).set_text("^.billing");
    root
}

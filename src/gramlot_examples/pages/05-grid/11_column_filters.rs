use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_div = page.div(kw! { datapath: "sample", max_width: "56rem" });
    for (label, choice) in [
        ("Tutti", ""),
        ("John", "john"),
        ("John e Fred", "john,fred"),
    ] {
        page_div
            .button(kw! { action: "this.SET('.setFilter', choice)", choice: choice })
            .set_text(label);
    }
    let mut frame_grid = page_div.frameGrid(kw! {
        storepath: ".customers", rowMode: "attributes", searchOn: "Customer:name",
        height: "350px", grid_id: "column-facets", grid_columnFilters: true,
        grid_setFilter: "^.setFilter",
    });
    let mut grid = frame_grid.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! {
        field: "john", name: "J", title: "John", width: "40px", align: "center",
        check: "multiple", checked: "^.sets.john", checkedField: "id",
    });
    columns.column(kw! {
        field: "fred", name: "F", title: "Fred", width: "40px", align: "center",
        check: "multiple", checked: "^.sets.fred", checkedField: "id",
    });
    for (field, name, width) in [
        ("name", "Customer", "180px"),
        ("city", "City", "150px"),
        ("category", "Category", "150px"),
    ] {
        columns.column(kw! { field: field, name: name, width: width });
    }
    columns.column(kw! { field: "joined", name: "Joined", dtype: "D", width: "130px" });
    page
}

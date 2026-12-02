use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page
        .main(kw! { datapath: "sample", padding: "20px", max_width: "1080px", margin: "0 auto" });
    main_content.radioButtonText(kw! {
        value: "^.mode", values: "none:None,single:Single,multi:Multi",
        lbl: "selectionMode", margin_bottom: "12px",
    });
    let mut frame = main_content.frameGrid(kw! {
        storepath: ".rows", rowMode: "attributes", rowHeaders: true,
        selectionMode: "^.mode", selectedId: "^.id", selectedPkeys: "^.keys",
        selected_description: "^.names", height: "300px",
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "code", name: "Code", width: "90px" });
    columns.column(kw! { field: "description", name: "Description", width: "240px" });
    columns.column(kw! { field: "quantity", name: "Quantity", dtype: "L", width: "100px" });
    columns.column(kw! {
        field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "120px",
    });
    let mut facts = main_content.formlet(kw! { columns: 2, col_min_width: "12rem", margin_top: "12px" });
    facts.div(kw! { lbl: "selectedId" }).set_text("^.id");
    facts.div(kw! { lbl: "selectedPkeys" }).set_text("^.keys");
    facts.div(kw! { lbl: "selected_description" }).set_text("^.names");
    facts.div(kw! { lbl: "selectionLength" }).set_text("^.selectionLength");
    page
}

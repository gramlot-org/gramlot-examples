use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page
        .main(kw! { datapath: "sample", padding: "20px", max_width: "1080px", margin: "0 auto" });
    main_content.numberTextBox(kw! {
        value: "^.vat", lbl: "VAT %", dtype: "N", format: "0.00", live: true,
        box_c_width: "10rem", margin_bottom: "12px",
    });
    let mut frame =
        main_content.frameGrid(kw! { storepath: ".rows", rowMode: "attributes", height: "340px" });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "code", name: "Code", width: "90px" });
    columns.column(kw! { field: "description", name: "Description", width: "200px" });
    columns
        .column(kw! { field: "quantity", name: "Quantity", dtype: "L", width: "90px", edit: true });
    columns.column(kw! {
        field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "110px",
        edit: true,
    });
    columns.column(kw! {
        field: "total", name: "Total", dtype: "N", format: "0.00", width: "110px",
        formula: "quantity * price", calculated: true,
    });
    columns.column(kw! {
        field: "tax", name: "VAT amount", dtype: "N", format: "0.00", width: "110px",
        formula: "total * vat / 100", formula_vat: "^.vat", calculated: true,
    });
    columns.column(kw! {
        field: "gross", name: "Gross", dtype: "N", format: "0.00", width: "110px",
        formula: "total + tax", calculated: true,
    });
    page
}

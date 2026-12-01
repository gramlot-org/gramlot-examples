use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page
        .main(kw! { datapath: "sample", padding: "20px", max_width: "1080px", margin: "0 auto" });
    let mut frame = main_content.frameGrid(kw! {
        storepath: ".rows", rowMode: "attributes", searchOn: true, height: "330px",
        grid_id: "grid-search-demo", grid_rowHeaders: true,
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "description", name: "Product", width: "230px" });
    columns.column(kw! { field: "category", name: "Category", width: "130px" });
    columns.column(kw! { field: "quantity", name: "Quantity", dtype: "L", width: "100px" });
    columns.column(kw! {
        field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "115px",
    });
    columns.column(kw! { field: "updated", name: "Updated", dtype: "D", width: "130px" });
    let mut guide = main_content
        .div(kw! { display: "flex", flex_wrap: "wrap", gap: "12px", margin_top: "20px" });
    hint(
        &mut guide,
        "01 · Text",
        "All columns → lamp",
        "Find lamps anywhere. Choose Product and try lamp|desk to match either word.",
    );
    hint(&mut guide, "02 · Numbers","Quantity → > 2","Compare raw numbers: > 2, <= 12, = 0 or ! 0. Unit price accepts decimals in your browser locale.");
    hint(&mut guide, "03 · Dates","Updated → >= 2026-10-15","Use a complete date. ISO dates work across locales; local date notation follows your browser.");
    page
}

fn hint(parent: &mut impl Pane, title: &str, example: &str, description: &str) {
    let mut card = parent.section(kw! {
        flex: "1 1 210px", padding: "16px", border: "1px solid var(--gramlot-border)",
        border_radius: "var(--gramlot-radius-lg)", background: "var(--gramlot-surface)",
    });
    card.h3(kw! { font_size: "14px", margin: "0 0 10px" })
        .set_text(title);
    card.p(kw! { font_weight: "600", margin: "0 0 8px" })
        .set_text(example);
    card.p(kw! {
        color: "var(--gramlot-text-secondary)", font_size: "13px", line_height: "1.5",
        margin: "0",
    })
    .set_text(description);
}

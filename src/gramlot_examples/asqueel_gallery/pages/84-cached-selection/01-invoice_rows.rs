use gramlot_rust_server::{kw,recipe::{el,El,Pane,AttrValue}};
use gramlot_rust_server::{virtual_selection::VirtualSelectionStore,page_store::{Factory,PageStore}};
#[path="../../../base/database.rs"] mod database;
const FIELDS:[&str;10]=["id","customer_name","state","invoice_number","invoice_date","product_code","description","quantity","unit_price","tot_price"];
const LIMITS:[i64;11]=[100,500,1000,2000,5000,10000,20000,50000,100000,200000,500000];
const COLUMNS:&str="$id,@invoice_id.@customer_id.account_name AS customer_name,@invoice_id.@customer_id.state AS state,@invoice_id.inv_number AS invoice_number,@invoice_id.date AS invoice_date,@product_id.code AS product_code,@product_id.description AS description,$quantity,$unit_price,$tot_price";
pub const PAGE_STORE:Option<Factory>=Some(store);
fn store()->PageStore {
    VirtualSelectionStore {
        table: || database::table("invc.invoice_row").map_err(|e|e.to_string()),
        fields:&FIELDS,columns:COLUMNS,order_by:"$id",limits:&LIMITS,threshold:100,group_by:Some("state")
    }.into_store()
}
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    let mut n1 = root.main(kw! { datapath: "trial", padding: "16px" });
    n1.dataSetter(kw! { destination_path: ".reload", value: 0 });
    n1.dataSetter(kw! { destination_path: ".selection", value: AttrValue::from(serde_json::json!({"rows": {}, "count": 0})) });
    n1.dataSetter(kw! { destination_path: ".metrics", value: AttrValue::from(serde_json::json!({})) });
    n1.dataSetter(kw! {destination_path:".groups", value:AttrValue::from(serde_json::json!({}))});
    n1.dataBinder(kw! {destination_path:".groups",server_path:"selection_groups"});
    let mut group_grid=n1.grid(kw! {storepath:".groups",rowMode:"attributes",height:"136px",id:"trial-groups"});
    let mut grouped=group_grid.r#struct(kw!{});
    grouped.column(kw!{field:"dimension",name:"State",width:"60%"});
    grouped.column(kw!{field:"nrows",name:"Invoice rows",dtype:"L",width:"40%"});
    n1.dataSetter(kw! { destination_path: ".seed", value: "" });
    n1.dataSetter(kw! { destination_path: ".sort", value: "" });
    n1.dataBinder(kw! { destination_path: ".inbox", server_path: "selection_window" });
    n1.dataBinder(kw! { destination_path: ".ready", server_path: "selection_ready" });
    n1.append_element(el("windowSelection").attrs(kw! { ready: "^.ready", inbox: "^.inbox", limit: "^.limit", seed: "^.seed", sortedBy: "^.sort", viewport: "^.viewport", reload: "^.reload", result: "^.selection", metrics: "^.metrics", status: "^.status", display: "none" }));
    let mut n10 = n1.div(kw! { display: "grid", grid_template_columns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "8px", margin_bottom: "12px" });
    let mut n11 = n10.div(kw! { padding: "8px 10px", background: "var(--gramlot-surface-subtle)", border_radius: "6px", border: "1px solid var(--gramlot-border)" });
    n11.div(kw! { font_size: "12px", color: "var(--gramlot-text-secondary)" }).set_text("Count / threshold");
    n11.div(kw! { format: "0.00", mask: "{} ms", id: "trial-count_ms", font_weight: 600 }).set_text("^.metrics.count_ms");
    let mut n14 = n10.div(kw! { padding: "8px 10px", background: "var(--gramlot-surface-subtle)", border_radius: "6px", border: "1px solid var(--gramlot-border)" });
    n14.div(kw! { font_size: "12px", color: "var(--gramlot-text-secondary)" }).set_text("Materialization");
    n14.div(kw! { format: "0.00", mask: "{} ms", id: "trial-materialize_ms", font_weight: 600 }).set_text("^.metrics.materialize_ms");
    let mut n17 = n10.div(kw! { padding: "8px 10px", background: "var(--gramlot-surface-subtle)", border_radius: "6px", border: "1px solid var(--gramlot-border)" });
    n17.div(kw! { font_size: "12px", color: "var(--gramlot-text-secondary)" }).set_text("First window ready");
    n17.div(kw! { format: "0.00", mask: "{} ms", id: "trial-first_ms", font_weight: 600 }).set_text("^.metrics.first_ms");
    let mut n20 = n10.div(kw! { padding: "8px 10px", background: "var(--gramlot-surface-subtle)", border_radius: "6px", border: "1px solid var(--gramlot-border)" });
    n20.div(kw! { font_size: "12px", color: "var(--gramlot-text-secondary)" }).set_text("Server window read");
    n20.div(kw! { format: "0.00", mask: "{} ms", id: "trial-window_ms", font_weight: 600 }).set_text("^.metrics.window_ms");
    let mut n23 = n10.div(kw! { padding: "8px 10px", background: "var(--gramlot-surface-subtle)", border_radius: "6px", border: "1px solid var(--gramlot-border)" });
    n23.div(kw! { font_size: "12px", color: "var(--gramlot-text-secondary)" }).set_text("Scroll → window ready");
    n23.div(kw! { format: "0.00", mask: "{} ms", id: "trial-scroll_ms", font_weight: 600 }).set_text("^.metrics.scroll_ms");
    let mut n26 = n10.div(kw! { padding: "8px 10px", background: "var(--gramlot-surface-subtle)", border_radius: "6px", border: "1px solid var(--gramlot-border)" });
    n26.div(kw! { font_size: "12px", color: "var(--gramlot-text-secondary)" }).set_text("Server search");
    n26.div(kw! { format: "0.00", mask: "{} ms", id: "trial-search_ms", font_weight: 600 }).set_text("^.metrics.search_ms");
    let mut n29 = n10.div(kw! { padding: "8px 10px", background: "var(--gramlot-surface-subtle)", border_radius: "6px", border: "1px solid var(--gramlot-border)" });
    n29.div(kw! { font_size: "12px", color: "var(--gramlot-text-secondary)" }).set_text("Search → window ready");
    n29.div(kw! { format: "0.00", mask: "{} ms", id: "trial-search_total_ms", font_weight: 600 }).set_text("^.metrics.search_total_ms");
    let mut n32 = n10.div(kw! { padding: "8px 10px", background: "var(--gramlot-surface-subtle)", border_radius: "6px", border: "1px solid var(--gramlot-border)" });
    n32.div(kw! { font_size: "12px", color: "var(--gramlot-text-secondary)" }).set_text("Server sort");
    n32.div(kw! { format: "0.00", mask: "{} ms", id: "trial-sort_ms", font_weight: 600 }).set_text("^.metrics.sort_ms");
    let mut n35 = n1.frameGrid(kw! { storepath: ".selection.rows", rowMode: "attributes", height: "460px", border: "1px solid var(--gramlot-border)", overflow: "hidden" });
    let mut n36 = n35.top();
    let mut n37 = n36.menu(kw! { presentation: "bar", padding: "4px 8px", aria_label: "Selection trial tools" });
    let mut n38 = n37.menuline(kw! { group: true });
    n38.textbox(kw! { variant: "search", value: "^.seed", live: true, placeholder: "Search all text columns", aria_label: "Server search", width: "280px" });
    n37.spacer(kw! { flex: 1 });
    let mut n41 = n37.menuline(kw! { group: true });
    let mut n42 = n41.select(kw! { value: "^.limit", default: "1000", lbl: "Max rows", lbl_position: "L", width: "7rem" });
    n42.option(kw! { value: "100" }).set_text("100");
    n42.option(kw! { value: "500" }).set_text("500");
    n42.option(kw! { value: "1000" }).set_text("1000");
    n42.option(kw! { value: "2000" }).set_text("2000");
    n42.option(kw! { value: "5000" }).set_text("5000");
    n42.option(kw! { value: "10000" }).set_text("10000");
    n42.option(kw! { value: "20000" }).set_text("20000");
    n42.option(kw! { value: "50000" }).set_text("50000");
    n42.option(kw! { value: "100000" }).set_text("100000");
    n42.option(kw! { value: "200000" }).set_text("200000");
    n42.option(kw! { value: "500000" }).set_text("500000");
    n37.menuline(kw! { caption: "Reload", action: "this.SET('.reload', this.GET('.reload') + 1)" });
    let mut n55 = n35.bottom();
    let mut n56 = n55.menu(kw! { presentation: "bar", padding: "4px 8px", aria_label: "Selection trial status" });
    let mut n57 = n56.menuline(kw! { group: true });
    n57.span(kw! { id: "trial-status", margin_right: "16px" }).set_text("^.status");
    n57.span(kw! { mask: "Loaded: {}", id: "trial-count", margin_right: "16px" }).set_text("^.selection.count");
    n57.span(kw! { mask: "Mode: {}", id: "trial-mode", margin_right: "12px" }).set_text("^.selection.mode");
    n57.span(kw! { mask: "Browser rows: {}", id: "trial-resident", margin_right: "12px" }).set_text("^.selection.resident");
    n57.span(kw! { mask: "Threshold: {}", id: "trial-threshold" }).set_text("^.selection.threshold");
    let mut n63 = n35.grid();
    n63.set_attrs(kw! {id: "trial-grid", rowHeaders: true, rowResize: false, windowInfo: "^.selection.window", viewport: "^.viewport", sortRequest: "^.sort"});
    let mut n64 = n63.r#struct(kw! {  });
    n64.column(kw! { field: "customer_name", name: "Customer", width: "210px", dtype: "T", white_space: "pre-wrap" });
    n64.column(kw! { field: "state", name: "State", width: "65px", dtype: "T" });
    n64.column(kw! { field: "invoice_number", name: "Invoice", width: "115px", dtype: "T" });
    n64.column(kw! { field: "invoice_date", name: "Date", width: "110px", dtype: "D" });
    n64.column(kw! { field: "product_code", name: "Product", width: "100px", dtype: "T" });
    n64.column(kw! { field: "description", name: "Description", width: "280px", dtype: "T", white_space: "pre-wrap" });
    n64.column(kw! { field: "quantity", name: "Quantity", width: "90px", dtype: "L" });
    n64.column(kw! { field: "unit_price", name: "Unit price", width: "110px", dtype: "N", format: "0.00" });
    n64.column(kw! { field: "tot_price", name: "Total", width: "115px", dtype: "N", format: "0.00" });
    root
}

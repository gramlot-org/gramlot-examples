use gramlot_rust_server::{
    bag::{Bag, BagNode, DataValue},
    kw,
    recipe::{El, Pane},
    Endpoint, PageState,
};
use serde_json::Value;

#[path = "../../../base/database.rs"]
mod database;
#[path = "../../../base/db_select.rs"]
mod db_select;

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut pane = root.main(kw! {datapath:"relations", class:"example-page stack"});
    let initial = Bag::from([
        BagNode::new("rows", Bag::default()),
        BagNode::new("count", Value::from(0)),
    ]);
    pane.dataSetter(kw! {destination_path:".selection", value:initial});
    pane.formlet(kw! {}).dbSelect(kw! {value:"^.id", table: "invc.customer", caption_field: "account_name", lbl:"Customer", placeholder:"Search customers", id:"relations-customer"});
    pane.dataRpc(kw! {method:"load_invoice_relations", customer_id:"^.id", result_path:".selection", _init:true});
    let mut frame = pane.frameGrid(kw! {storepath:".selection.rows", rowMode:"attributes", height:"320px", grid_id:"invoice-relations-grid"});
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! {field:"invoice_number", name:"Invoice", width:"120px"});
    columns.column(kw! {field:"invoice_date", name:"Date", dtype:"D", width:"110px"});
    columns.column(kw! {field:"product_code", name:"Product", width:"110px"});
    columns.column(kw! {field:"description", name:"Description", width:"210px"});
    columns.column(kw! {field:"quantity", name:"Quantity", dtype:"L", width:"90px"});
    pane.p(kw! {id:"invoice-relations-count", mask:"Invoice lines shown: {}"})
        .set_text("^.selection.count");
    root
}

fn load_invoice_relations(_: &PageState, params: &Value) -> Result<DataValue, String> {
    let customer = params["customer_id"].as_str().unwrap_or_default();
    let records = if customer.is_empty() {
        Vec::new()
    } else {
        database::read_only(|tx| {
            Ok(database::table("invc.invoice_row")?.query(kw! {
                columns:concat!("@invoice_id.inv_number AS invoice_number,@invoice_id.date AS invoice_date,",
                    "@product_id.code AS product_code,@product_id.description AS description,$quantity"),
                where:"@invoice_id.customer_id=:customer_id", sqlparams:kw! {customer_id:customer},
                order_by:"@invoice_id.date,@invoice_id.inv_number,$id", limit:25
            })?.fetch(tx)?)
        }).map_err(|e| e.to_string())?
    };
    DataValue::try_from(database::selection(records).map_err(|e| e.to_string())?)
}

pub const ENDPOINTS: &[Endpoint] = &[
    Endpoint::new("dbSelect", db_select::db_select),
    Endpoint::new("load_invoice_relations", load_invoice_relations),
];

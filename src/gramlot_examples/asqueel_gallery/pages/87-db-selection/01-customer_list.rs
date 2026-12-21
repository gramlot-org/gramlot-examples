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
    let mut pane = root.main(kw! {datapath:"customers", class:"example-page stack"});
    let initial = Bag::from([
        BagNode::new("rows", Bag::default()),
        BagNode::new("count", Value::from(0)),
    ]);
    pane.dataSetter(kw! {destination_path:".selection", value:initial});
    pane.formlet(kw! {}).dbSelect(
        kw! {value:"^.state", table: "invc.state", caption_field: "name", default:"VIC", lbl:"State", id:"selection-state"},
    );
    pane.dataRpc(
        kw! {method:"load_customers", state:"^.state", result_path:".selection", _init:true},
    );
    let mut frame = pane.frameGrid(kw! {storepath:".selection.rows", rowMode:"attributes", height:"320px", grid_id:"customer-list-grid"});
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! {field:"account_name", name:"Customer", width:"210px"});
    columns.column(kw! {field:"suburb", name:"Locality", width:"160px"});
    columns.column(kw! {field:"state", name:"State", width:"75px"});
    pane.p(kw! {id:"customer-list-count", mask:"Customers shown: {}"})
        .set_text("^.selection.count");
    root
}

fn load_customers(_: &PageState, params: &Value) -> Result<DataValue, String> {
    let state = params["state"].as_str().unwrap_or_default();
    let records = if state.is_empty() {
        Vec::new()
    } else {
        database::read_only(|tx| {
            Ok(database::table("invc.customer")?
                .query(kw! {
                    columns:"$id,$account_name,$suburb,$state", where:"$state=:state",
                    sqlparams:kw! {state:state}, order_by:"$account_name,$id", limit:25
                })?
                .fetch(tx)?)
        })
        .map_err(|e| e.to_string())?
    };
    DataValue::try_from(database::selection(records).map_err(|e| e.to_string())?)
}

pub const ENDPOINTS: &[Endpoint] = &[
    Endpoint::new("dbSelect", db_select::db_select),
    Endpoint::new("load_customers", load_customers),
];

use genro_bag::{Bag, BagNode};
use gramlot_rust_server::{
    bag::DataValue,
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
    let mut pane = root.main(kw! {datapath:"customer", class:"example-page stack"});
    pane.formlet(kw! {}).dbSelect(kw! {value:"^.id", table: "invc.customer", caption_field: "account_name", selectedCaption:".name", lbl:"Customer", placeholder:"Search customers", id:"record-customer"});
    let mut load = pane.button(kw! {disabled:"^.id:=!{}"});
    load.set_text("Load customer");
    load.dataRpc(kw! {
        method:"load_customer", customer_id:"=.id", name:"=.name", result_path:".record",
        _ask:serde_json::json!({"title":"Load {name}", "msg":"Read the customer record for {name}?"})
    });
    let mut fields = pane.formlet(kw! {datapath:".record", col_min_width:"12rem"});
    fields
        .div(kw! {lbl:"Account name", id:"record-name"})
        .set_text("^.account_name");
    fields
        .div(kw! {lbl:"Locality", id:"record-suburb"})
        .set_text("^.suburb");
    fields
        .div(kw! {lbl:"State", id:"record-state"})
        .set_text("^.state_name");
    root
}

fn load_customer(_: &PageState, params: &Value) -> Result<DataValue, String> {
    let Some(id) = params["customer_id"].as_str().filter(|id| !id.is_empty()) else {
        return DataValue::try_from(Bag::new());
    };
    let record = database::read_only(|tx| {
        let rows = database::table("invc.customer")?
            .query(kw! {
                columns:"$id,$account_name,$suburb,$state,@state.name AS state_name",
                where:"$id=:customer_id", sqlparams:kw! {customer_id:id}, limit:1
            })?
            .fetch(tx)?;
        let mut record = Bag::new();
        if let Some(row) = rows.into_iter().next() {
            for (key, value) in database::fields(row)? {
                record.append_node(BagNode::new(key, value));
            }
        }
        Ok(record)
    })
    .map_err(|e| e.to_string())?;
    DataValue::try_from(record)
}

pub const ENDPOINTS: &[Endpoint] = &[
    Endpoint::new("dbSelect", db_select::db_select),
    Endpoint::new("load_customer", load_customer),
];

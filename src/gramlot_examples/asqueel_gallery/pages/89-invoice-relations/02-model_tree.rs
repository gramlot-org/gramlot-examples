use gramlot_rust_server::{
    asqueel_relations::relation_level,
    bag::DataValue,
    kw,
    recipe::{El, Pane},
    tree_store::relation_tree,
    Endpoint, PageState,
};
use serde_json::Value;

#[path = "../../../base/database.rs"]
mod database;

const TABLE: &str = "invc.customer";

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut pane = root.main(kw! {class:"example-page"});
    relation_tree(&mut pane, "model", TABLE, "invoice-model-tree");
    root
}

fn model_level(_: &PageState, request: &Value) -> Result<DataValue, String> {
    let source = database::model().map_err(|e| e.to_string())?;
    DataValue::try_from(relation_level(&source, &[TABLE], request)?)
}

pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("relation_tree", model_level)];

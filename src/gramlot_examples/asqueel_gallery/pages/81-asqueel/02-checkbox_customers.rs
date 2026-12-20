use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

#[path = "../../../base/database.rs"]
mod database;
#[path = "../../../base/db_select.rs"]
mod db_select;
pub use db_select::ENDPOINTS;

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut pane = root.main(kw! {datapath: "selection"});
    pane.dbSelect(kw! { value: "^.state", default: "", dbtable: "states", lbl: "State" });
    pane.checkBoxText(kw! {
        value: "^.customers", dbtable: "customers", popup: true,
        condition: "$state=:state", condition_state: "^.state", lbl: "Customers"
    });
    pane.p(kw! {}).set_text("^.customers");
    root
}

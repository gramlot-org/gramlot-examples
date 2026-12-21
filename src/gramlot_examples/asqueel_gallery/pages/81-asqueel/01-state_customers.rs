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
    let mut pane = root.main(kw! {datapath: "selection", class: "example-page stack", max_width: "850px", margin: "0 auto", padding: "24px"});
    let mut fields = pane.formlet(kw! {class: "card", col_min_width: "16rem", padding: "20px", gap: "18px"});
    fields.filteringSelect(kw! {value: "^.state_caption", values: "name:Full name,code:Code", default: "name", lbl: "State label", id: "state-caption"});
    fields.dbSelect(kw! {value: "^.state", table: "invc.state", lbl: "State", id: "state",
        caption_field: "^.state_caption", selectedCaption: ".state_name", placeholder: "Choose a state",
        emptyLabel: "No state", box_c_width: "100%"});
    fields.dbSelect(
        kw! {value: "^.customer", table: "invc.customer", caption_field: "account_name", columns: "state,suburb", lbl: "Customer", id: "customer",
        condition: "$state=:state", condition_state: "^.state", weakCondition: "^.weak",
        validate_notnull: true, selectedCaption: ".caption", selected_state: ".customer_state",
        auxColumns: "@state.name", placeholder: "Search customers", box_c_width: "100%"},
    );
    fields.checkbox(
        kw! {value: "^.weak", label: "Prefer this state (weak condition)", default: false},
    );
    fields.dbComboBox(kw! {value: "^.free_name", table: "invc.customer", caption_field: "account_name", columns: "state,suburb", lbl: "Free text or customer",
        id: "suggestion", placeholder: "Type a name or choose a suggestion", auxColumns: "@state.name",
        selected_suburb: ".free_suburb", box_c_width: "100%"});
    let mut details = pane.div(kw! {class: "card stack", padding: "16px"});
    for (label, path) in [
        ("Chosen state", "^.state_name"),
        ("Customer", "^.caption"),
        ("Customer state", "^.customer_state"),
        ("Free text or customer", "^.free_name"),
        ("Its locality", "^.free_suburb"),
    ] {
        let mut line = details.div(kw! {});
        line.strong(kw! {}).set_text(format!("{label}: "));
        line.span(kw! {}).set_text(path);
    }
    root
}

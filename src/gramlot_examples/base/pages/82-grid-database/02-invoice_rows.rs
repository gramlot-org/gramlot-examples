use chrono::NaiveDate;
use genro_bag::genro_tytx::Value as Scalar;
use genro_bag::{Bag, BagNode, Value};
use gramlot_rust_server::{
    bag::{self, DataValue},
    kw,
    recipe::{El, Pane},
    Endpoint, PageState,
};
use rust_decimal::Decimal;
use serde_json::Value as Json;

#[path = "../../database.rs"]
mod database;

const ROW_LIMITS: [usize; 9] = [100, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000];
const COLUMNS: &str = concat!(
    "$id, @invoice_id.@customer_id.account_name AS customer_name, ",
    "@invoice_id.@customer_id.state AS state, @invoice_id.inv_number AS invoice_number, ",
    "@invoice_id.date AS invoice_date, @product_id.code AS product_code, ",
    "@product_id.description AS description, $quantity, $unit_price, $tot_price"
);

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut main = root.main(kw! {datapath:"invoice_rows", padding:"16px"});
    let initial = bag::Bag::from([
        bag::BagNode::new("rows", bag::Bag::default()),
        bag::BagNode::new("count", Json::from(0)),
    ]);
    main.dataSetter(kw! {destination_path: ".selection", value: initial});
    main.dataRpc(kw! {method: "load_rows", result_path: ".selection", limit: "^.limit", _init: true, _fired: "^.reload",
        _onCalling: "this.SET('.status', 'Loading from PostgreSQL…')", _onResult: "this.SET('.status', 'Loaded')",
        _onError: "this.SET('.status', 'Load failed: ' + error.message)"});
    let mut frame = main.frameGrid(kw! {storepath: ".selection.rows", rowMode: "attributes", searchOn: true,
        height: "calc(100vh - 32px)", min_height: "320px", grid_id: "invoice-row-db-grid", rowHeaders: true, rowResize: true});
    let mut bottom = frame.bottom();
    let mut bar = bottom.menu(
        kw! {presentation: "bar", aria_label: "Selection status and loading", padding: "4px 8px"},
    );
    let mut facts = bar.menuline(kw! {group: true, gap: "12px"});
    facts.span(kw! {id: "db-grid-status"}).set_text("^.status");
    facts
        .span(kw! {mask: "Requested: {}", id: "db-grid-requested"})
        .set_text("^.selection.requested");
    facts
        .span(kw! {mask: "Loaded: {}", id: "db-grid-count"})
        .set_text("^.selection.count");
    bar.spacer(kw! {flex: 1});
    let mut group = bar.menuline(kw! {group: true});
    let mut choice = group.select(kw! {value: "^.limit", default: "1000", lbl: "Max rows", lbl_position: "L", id: "db-grid-limit", width: "7rem"});
    for n in ROW_LIMITS {
        choice
            .option(kw! {value: n.to_string()})
            .set_text(n.to_string());
    }
    bar.menuline(kw! {caption: "Reload", action: "this.FIRE('.reload')", tooltip: "Run the query again and replace the selection"});
    let mut grid = frame.grid();
    let mut cols = grid.r#struct(kw! {});
    cols.column(
        kw! {field: "customer_name", name: "Customer", width: "210px", white_space:"pre-wrap"},
    );
    cols.column(kw! {field: "state", name: "State", width: "65px"});
    cols.column(kw! {field: "invoice_number", name: "Invoice", width: "115px"});
    cols.column(kw! {field: "invoice_date", name: "Date", dtype:"D", width: "110px"});
    cols.column(kw! {field: "product_code", name: "Product", width: "100px"});
    cols.column(
        kw! {field: "description", name: "Description", width: "280px", white_space:"pre-wrap"},
    );
    cols.column(kw! {field: "quantity", name: "Quantity", dtype:"L", width: "90px"});
    cols.column(
        kw! {field: "unit_price", name: "Unit price", dtype:"N", format:"0.00", width: "110px"},
    );
    cols.column(kw! {field: "tot_price", name: "Total", dtype:"N", format:"0.00", width: "115px"});
    root
}

fn record(index: usize, row: postgres::Row) -> Result<BagNode, postgres::Error> {
    let mut node = BagNode::new(format!("r{index}"), Value::default());
    for column in row.columns() {
        let name = column.name();
        let value = match name {
            "invoice_date" => row.try_get::<_, Option<NaiveDate>>(name)?.map(|d| Scalar::Date(d).into()),
            "unit_price" | "tot_price" => row.try_get::<_, Option<Decimal>>(name)?.map(|d| Scalar::Decimal(d).into()),
            "quantity" => row.try_get::<_, Option<i32>>(name)?.map(Value::from),
            _ => row.try_get::<_, Option<String>>(name)?.map(Value::from),
        };
        if let Some(value) = value {
            node.attrs.insert(name.into(), value);
        }
    }
    Ok(node)
}

fn load_rows(_: &PageState, params: &Json) -> Result<DataValue, String> {
    let n = ROW_LIMITS
        .into_iter()
        .find(|n| params["limit"].as_str() == Some(&n.to_string()))
        .ok_or("Choose one of the declared record limits")?;
    let rows = database::read_only(|tx| {
        Ok(database::table("invc.invoice_row")?
            .query(kw! {columns: COLUMNS, order_by: "$id", limit: n})?
            .fetch(tx)?)
    })
    .map_err(|e| e.to_string())?;
    let count = rows.len();
    let nodes = rows
        .into_iter()
        .enumerate()
        .map(|(i, r)| record(i, r))
        .collect::<Result<Vec<_>, _>>()
        .map_err(|e| e.to_string())?;
    DataValue::try_from(Bag::from_nodes(vec![
        BagNode::new("rows", Bag::from_nodes(nodes)),
        BagNode::new("count", count),
        BagNode::new("requested", n),
    ]))
}
pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("load_rows", load_rows)];

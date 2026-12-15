use genro_bag::{Bag, BagNode, Value as BagValue};
use gramlot_rust_server::{
    bag::DataValue,
    kw,
    recipe::{El, Pane},
    tree_store::{branch, tree_store},
    Endpoint, PageState,
};
use postgres::Transaction;
use serde_json::Value;

#[path = "../../database.rs"]
mod database;

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut pane = root.main(kw! {class:"example-page"});
    tree_store(
        &mut pane,
        "records",
        "invoice_tree",
        "customer-invoices-tree",
    );
    root
}

fn item(label: String, caption: Option<String>, kind: &str, value: BagValue) -> BagNode {
    let mut node = BagNode::new(label, value);
    if let Some(caption) = caption {
        node.attrs.insert("caption".into(), caption.into());
    }
    node.attrs.insert("node_kind".into(), kind.into());
    node
}

fn records(tx: &mut Transaction, ids: &[&str]) -> database::ResultOf<Bag> {
    let mut nodes = Bag::new();
    match ids {
        [] => {
            let customers = database::table("invc.customer")?
                .query(kw! {
                    columns:"$id,$account_name",order_by:"$account_name,$id",limit:25
                })?
                .fetch(tx)?;
            for row in customers {
                let id: &str = row.try_get("id")?;
                nodes.append_node(item(
                    format!("c_{id}"),
                    row.try_get("account_name")?,
                    "customer",
                    branch(),
                ));
            }
        }
        [customer] => {
            let invoices=database::table("invc.invoice")?.query(kw! {
                columns:"$id,$inv_number",where:"$customer_id=:customer",sqlparams:kw! {customer:*customer},
                order_by:"$date,$inv_number,$id"
            })?.fetch(tx)?;
            for invoice in invoices {
                let id: &str = invoice.try_get("id")?;
                nodes.append_node(item(
                    format!("i_{id}"),
                    invoice.try_get("inv_number")?,
                    "invoice",
                    branch(),
                ));
            }
        }
        [customer, invoice] => {
            let lines=database::table("invc.invoice_row")?.query(kw! {
                columns:"$id,$quantity",where:"$invoice_id=:invoice AND @invoice_id.customer_id=:customer",
                sqlparams:kw! {customer:*customer,invoice:*invoice},order_by:"$id"
            })?.fetch(tx)?;
            for (index, row) in lines.into_iter().enumerate() {
                let id: &str = row.try_get("id")?;
                let quantity: Option<i32> = row.try_get("quantity")?;
                let mut caption = format!("Line {}", index + 1);
                if let Some(q) = quantity {
                    caption.push_str(&format!(" · Quantity {q}"));
                }
                nodes.append_node(item(format!("r_{id}"), Some(caption), "line", branch()));
            }
        }
        [customer, invoice, line] => {
            let product=database::table("invc.invoice_row")?.query(kw! {
                columns:"$product_id,@product_id.code AS code,@product_id.description AS description",
                where:"$invoice_id=:invoice AND @invoice_id.customer_id=:customer AND $id=:line",
                sqlparams:kw! {customer:*customer,invoice:*invoice,line:*line}
            })?.fetch(tx)?.into_iter().next();
            if let Some(row) = product {
                if let Some(id) = row.try_get::<_, Option<&str>>("product_id")? {
                    let code: Option<&str> = row.try_get("code")?;
                    let description: Option<&str> = row.try_get("description")?;
                    let parts: Vec<_> = [code, description]
                        .into_iter()
                        .flatten()
                        .filter(|s| !s.is_empty())
                        .collect();
                    let caption = if parts.is_empty() {
                        id.to_string()
                    } else {
                        parts.join(" · ")
                    };
                    nodes.append_node(item(
                        format!("p_{id}"),
                        Some(caption),
                        "product",
                        BagValue::default(),
                    ));
                }
            }
        }
        _ => return Err("Invalid invoice tree path".into()),
    }
    Ok(nodes)
}

fn invoice_tree(_: &PageState, request: &Value) -> Result<DataValue, String> {
    let path = request
        .get("path")
        .map(|v| v.as_str().ok_or("Invalid invoice tree path"))
        .transpose()?
        .unwrap_or("");
    let mut ids = Vec::new();
    if !path.is_empty() {
        let prefixes = ["c_", "i_", "r_"];
        for (index, step) in path.split('.').enumerate() {
            let id = prefixes
                .get(index)
                .and_then(|prefix| step.strip_prefix(prefix))
                .filter(|s| !s.is_empty())
                .ok_or("Invalid invoice tree path")?;
            ids.push(id);
        }
    }
    let result = database::read_only(|tx| records(tx, &ids)).map_err(|e| e.to_string())?;
    DataValue::try_from(result)
}

pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("invoice_tree", invoice_tree)];

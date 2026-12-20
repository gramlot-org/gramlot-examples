use genro_bag::{Bag, BagNode, Value as BagValue};
use gramlot_rust_server::{
    bag::DataValue,
    kw,
    recipe::{El, Pane},
    tree_store::tree_store,
    Endpoint, PageState,
};
use postgres::Transaction;
use serde_json::Value;

#[path = "../../../base/database.rs"]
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

fn item(label: String, caption: Option<String>, kind: &str) -> BagNode {
    let mut node = BagNode::new(label, BagValue::default());
    if let Some(caption) = caption {
        node.attrs.insert("caption".into(), caption.into());
    }
    node.attrs.insert("node_kind".into(), kind.into());
    let (source, target, order) = match kind {
        "customer" => (
            "invc.customer.id",
            "invc.invoice.customer_id",
            "$date,$inv_number,$id",
        ),
        "invoice" => ("invc.invoice.id", "invc.invoice_row.invoice_id", "$id"),
        "line" => ("invc.invoice_row.product_id", "invc.product.id", ""),
        _ => return node,
    };
    node.attrs.insert("_from_fld".into(), source.into());
    node.attrs.insert("_target_fld".into(), target.into());
    if kind == "line" {
        node.attrs.insert("mode".into(), "O".into());
        node.attrs
            .insert("_resolver_name".into(), "relOneResolver".into());
        node.attrs
            .insert("_auto_relation_value".into(), "product_id".into());
    } else {
        node.attrs.insert("mode".into(), "M".into());
        node.attrs
            .insert("_resolver_name".into(), "relManyResolver".into());
        node.attrs
            .insert("_relation_value".into(), node.label[2..].to_string().into());
        node.attrs.insert("_many_order_by".into(), order.into());
    }
    node
}

fn records(tx: &mut Transaction, ids: &[&str]) -> database::ResultOf<Bag> {
    let mut nodes = Bag::new();
    match ids {
        [] => {
            let customers = database::table("invc.invoice")?
                .query(kw! {
                    columns:"$customer_id AS id,@customer_id.account_name AS account_name",
                    group_by:"$customer_id,@customer_id.account_name",
                    order_by:"@customer_id.account_name,$customer_id",limit:25
                })?
                .fetch(tx)?;
            for row in customers {
                let id: &str = row.try_get("id")?;
                nodes.append_node(item(
                    format!("c_{id}"),
                    row.try_get("account_name")?,
                    "customer",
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
                ));
            }
        }
        [customer, invoice] => {
            let lines=database::table("invc.invoice_row")?.query(kw! {
                columns:"$id,$quantity,$product_id",where:"$invoice_id=:invoice AND @invoice_id.customer_id=:customer",
                sqlparams:kw! {customer:*customer,invoice:*invoice},order_by:"$id"
            })?.fetch(tx)?;
            for (index, row) in lines.into_iter().enumerate() {
                let id: &str = row.try_get("id")?;
                let quantity: Option<i32> = row.try_get("quantity")?;
                let mut caption = format!("Line {}", index + 1);
                if let Some(q) = quantity {
                    caption.push_str(&format!(" · Quantity {q}"));
                }
                let mut line = item(format!("r_{id}"), Some(caption), "line");
                if let Some(product_id) = row.try_get::<_, Option<&str>>("product_id")? {
                    line.attrs.insert("product_id".into(), product_id.into());
                }
                nodes.append_node(line);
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
                    nodes.append_node(item(format!("p_{id}"), Some(caption), "product"));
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
    if ids.len() == 3 {
        if let Some(key) = request["attributes"]["_relation_value"].as_str() {
            if result
                .nodes()
                .first()
                .is_some_and(|node| node.label[2..] != *key)
            {
                return DataValue::try_from(Bag::new());
            }
        }
    }
    DataValue::try_from(result)
}

pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("invoice_tree", invoice_tree)];

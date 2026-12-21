use super::database::{read_only, table, ResultOf};
use asqueel::Table;
use gramlot_rust_server::{bag::DataValue, kw, Endpoint, PageState};
use postgres::Transaction;
use serde::Deserialize;
use serde_json::{json, Map, Value};

struct Selector {
    table: Table,
    id: &'static str,
    caption: &'static str,
    order: &'static str,
    fields: &'static [&'static str],
}

fn selector(name: &str) -> ResultOf<Selector> {
    Ok(match name {
        "invc.state" => Selector {
            table: table("invc.state")?,
            id: "code",
            caption: "name",
            order: "name",
            fields: &["code", "name"],
        },
        "invc.customer" => Selector {
            table: table("invc.customer")?,
            id: "id",
            caption: "account_name",
            order: "account_name,id",
            fields: &["id", "account_name", "suburb", "state"],
        },
        _ => return Err("Unknown selection table".into()),
    })
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct Request {
    table: String,
    #[serde(rename = "select_id")]
    id: Option<String>,
    #[serde(rename = "select_qs")]
    query: Option<String>,
    #[serde(rename = "caption_field")]
    caption: Option<String>,
    columns: Option<String>,
    hidden_columns: Option<String>,
    aux_columns: Option<String>,
    #[serde(rename = "order_by")]
    order: Option<String>,
    #[serde(default = "default_limit")]
    limit: Option<i64>,
    #[serde(default = "yes")]
    ignore_case: bool,
    condition: Option<String>,
    state: Option<String>,
    #[serde(default)]
    weak_condition: bool,
}

fn default_limit() -> Option<i64> {
    Some(10)
}
fn yes() -> bool {
    true
}
fn names(list: &str) -> impl Iterator<Item = &str> {
    list.split(',').map(str::trim).filter(|s| !s.is_empty())
}
fn add<'a>(fields: &mut Vec<&'a str>, name: &'a str) {
    if !fields.contains(&name) {
        fields.push(name);
    }
}
fn expression(field: &str) -> String {
    if field == "_at_state_name" {
        "@state.name".into()
    } else {
        format!("${field}")
    }
}
fn header(field: &str) -> &str {
    match field {
        "name" | "_at_state_name" => "State",
        "account_name" => "Customer",
        _ => field,
    }
}

impl Request {
    fn select(&self, tx: &mut Transaction) -> ResultOf<Value> {
        let service = selector(&self.table)?;
        if self.id.is_some() == self.query.is_some() || self.id.as_deref() == Some("") {
            return Err("Supply an ID or search text".into());
        }
        if self.limit.is_some_and(|n| n < 1) {
            return Err("Expected positive limit".into());
        }
        let conditioned = match self.condition.as_deref() {
            None if self.state.is_none() => false,
            Some("$state=:state") if self.table == "invc.customer" => true,
            _ => return Err("Unknown selection condition".into()),
        };
        let caption = self.caption.as_deref().unwrap_or(service.caption);
        let exposed = |field: &str| service.fields.contains(&field);
        if !exposed(caption) {
            return Err("Unknown caption".into());
        }
        let mut fields = vec![service.id];
        add(&mut fields, caption);
        let mut display = vec![caption];
        for name in names(self.columns.as_deref().unwrap_or("")) {
            add(&mut display, name);
            add(&mut fields, name);
        }
        for name in names(self.hidden_columns.as_deref().unwrap_or("")) {
            add(&mut fields, name);
        }
        if !fields.iter().all(|f| exposed(f)) {
            return Err("Unknown selection field".into());
        }
        for name in names(self.aux_columns.as_deref().unwrap_or("")) {
            let field = match name.trim_start_matches('$') {
                "@state.name" if self.table == "invc.customer" => "_at_state_name",
                field if exposed(field) => field,
                _ => return Err("Unknown auxiliary column".into()),
            };
            add(&mut display, field);
            add(&mut fields, field);
        }
        let mut order = Vec::new();
        for key in names(self.order.as_deref().unwrap_or(service.order)) {
            let field = key.strip_prefix('-').unwrap_or(key);
            if !exposed(field) {
                return Err("Unknown ordering field".into());
            }
            order.push(format!(
                "${field}{}",
                if field != key { " DESC" } else { "" }
            ));
        }
        if order.is_empty() {
            return Err("Expected ordering fields".into());
        }
        let mut projection = fields.clone();
        let check_state = conditioned && !self.weak_condition && self.id.is_some();
        if check_state {
            add(&mut projection, "state");
        }
        let columns = projection
            .iter()
            .map(|f| expression(f))
            .collect::<Vec<_>>()
            .join(",");
        let mut fetch = |filter_state: bool, contains: bool| -> ResultOf<Vec<postgres::Row>> {
            let mut options = kw! { columns: columns.clone(), order_by: order.join(","),
            limit: if self.id.is_some() { json!(1) } else { json!(self.limit) } };
            let mut predicates = Vec::new();
            let mut params = Map::new();
            if let Some(id) = &self.id {
                predicates.push(format!("${} = :id", service.id));
                params.insert("id".into(), json!(id));
            } else {
                if filter_state {
                    let Some(state) = &self.state else {
                        return Ok(Vec::new());
                    };
                    predicates.push("$state = :state".into());
                    params.insert("state".into(), json!(state));
                }
                if let Some(text) = self.query.as_deref().filter(|s| !s.is_empty()) {
                    let field = format!("COALESCE(CAST(${caption} AS TEXT),'')");
                    let (field, needle) = if self.ignore_case {
                        (format!("LOWER({field})"), "LOWER(:selector_query)")
                    } else {
                        (field, ":selector_query")
                    };
                    predicates.push(if contains {
                        format!("REPLACE({field},{needle},'') <> {field}")
                    } else {
                        format!("SUBSTR({field},1,LENGTH({needle})) = {needle}")
                    });
                    params.insert("selector_query".into(), json!(text));
                }
            }
            if !predicates.is_empty() {
                options.push(("where", predicates.join(" AND ").into()));
                options.push(("sqlparams", Value::Object(params).into()));
            }
            Ok(service.table.query(options)?.fetch(&mut *tx)?)
        };
        let mut search = |filter| -> ResultOf<Vec<postgres::Row>> {
            let rows = fetch(filter, false)?;
            if rows.is_empty() && self.query.as_deref().is_some_and(|s| !s.is_empty()) {
                fetch(filter, true)
            } else {
                Ok(rows)
            }
        };
        let mut rows = search(conditioned)?;
        if rows.is_empty() && conditioned && self.weak_condition && self.query.is_some() {
            rows = search(false)?;
        }
        let mut result = json!({"identifier":service.id, "caption":caption});
        let mut values = Vec::new();
        for row in rows {
            if check_state
                && (self.state.is_none()
                    || row.try_get::<_, Option<String>>("state")? != self.state)
            {
                result["errors"] = json!("Current value does not fit condition.");
            }
            let mut value = Map::new();
            for &field in &fields {
                value.insert(
                    field.into(),
                    json!(row.try_get::<_, Option<String>>(field)?),
                );
            }
            if !value[caption].is_string() {
                return Err("Selection caption must be text".into());
            }
            values.push(value);
        }
        result["rows"] = json!(values);
        if self.aux_columns.is_some() {
            result["headers"] = json!(display.iter().map(|s| header(s)).collect::<Vec<_>>());
            result["columns"] = json!(display);
        }
        Ok(result)
    }
}

pub(super) fn db_select(_: &PageState, params: &Value) -> Result<DataValue, String> {
    fn run(params: &Value) -> ResultOf<Value> {
        let request: Request = serde_json::from_value(params.clone())?;
        read_only(|tx| request.select(tx))
    }
    run(params).map(DataValue::from).map_err(|e| e.to_string())
}

pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("dbSelect", db_select)];

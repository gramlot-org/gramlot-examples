use asqueel::prelude::*;
use postgres::{Client, NoTls, Transaction};
use std::error::Error;

pub type ResultOf<T> = Result<T, Box<dyn Error>>;

pub fn read_only<T>(work: impl FnOnce(&mut Transaction) -> ResultOf<T>) -> ResultOf<T> {
    let dsn = std::env::var("ASQUEEL_PG_DSN")
        .unwrap_or_else(|_| "host=/tmp dbname=gramlot_base_asqueel".into());
    let mut client = Client::connect(&dsn, NoTls)?;
    let mut tx = client.build_transaction().read_only(true).start()?;
    let value = work(&mut tx)?;
    tx.commit()?;
    Ok(value)
}

pub fn model() -> ResultOf<genro_bag::Bag> {
    use genro_bag::genro_tytx::{Encoded, Transport};
    let source = Encoded::from(include_str!("invoice_model.tytx").trim());
    Ok(genro_bag::Bag::from_tytx(&asqueel::declaration::registry(), &source, Transport::Json, true)?)
}

pub fn table(name: &str) -> ResultOf<Table> {
    Ok(Table::from_source(&model()?, name)?)
}

// The PostgreSQL driver returns typed rows. Keep SQL NULLs and dates in the Data Bag.
pub fn fields(row: postgres::Row) -> ResultOf<genro_bag::Attrs> {
    use chrono::NaiveDate;
    use genro_bag::Value;
    use postgres::types::Type;

    let mut fields = genro_bag::Attrs::new();
    for (index, column) in row.columns().iter().enumerate() {
        let cell = match *column.type_() {
            Type::DATE => row.try_get::<_, Option<NaiveDate>>(index)?.map(|date| genro_bag::genro_tytx::Value::Date(date).into()),
            Type::INT4 => row.try_get::<_, Option<i32>>(index)?.map(Value::from),
            _ => row.try_get::<_, Option<String>>(index)?.map(Value::from),
        };
        fields.insert(column.name().into(), cell.unwrap_or_default());
    }
    Ok(fields)
}

pub fn selection(records: Vec<postgres::Row>) -> ResultOf<genro_bag::Bag> {
    use genro_bag::{Bag, BagNode, Value};

    let count = records.len();
    let mut rows = Bag::new();
    for (index, row) in records.into_iter().enumerate() {
        let mut node = BagNode::new(format!("r{index}"), Value::default());
        node.attrs = fields(row)?;
        rows.append_node(node);
    }
    Ok(Bag::from_nodes(vec![BagNode::new("rows", rows), BagNode::new("count", count)]))
}

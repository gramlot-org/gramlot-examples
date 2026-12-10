use std::{collections::{BTreeMap,BTreeSet},path::PathBuf};
use serde_json::{json,Value};
use gramlot_rust_server::bag::DataValue;
use genro_bag::{Bag,BagNode};
use chrono::NaiveDate;
#[path="database.rs"] mod database;

pub const STATES:[(&str,&str,&str);8]=[("NSW","New South Wales","NSW"),("VIC","Victoria","Vic."),("QLD","Queensland","Qld"),("SA","South Australia","SA"),("WA","Western Australia","WA"),("TAS","Tasmania","Tas."),("NT","Northern Territory","NT"),("ACT","Australian Capital Territory","ACT")];
pub fn geo_file(file:&str)->Result<Value,String>{
    let root=PathBuf::from(std::env::var("GRAMLOT_CHART_DATA").unwrap_or_else(|_|"/gallery-shared/chart-data".into()));
    serde_json::from_slice(&std::fs::read(root.join(file)).map_err(|e|e.to_string())?).map_err(|e|e.to_string())
}
pub fn state_geography()->Result<Value,String>{geo_file("states.geojson")}
pub fn coded_geography()->Result<Value,String>{
    let mut geo=state_geography()?;
    let features=geo["features"].as_array_mut().ok_or("Missing features")?;
    features.retain(|f|STATES.iter().any(|(_,name,_)|f["properties"]["name"].as_str()==Some(*name)));
    for feature in features {
        let name=feature["properties"]["name"].as_str().ok_or("Missing State name")?;
        let code=STATES.iter().find(|(_,n,_)|*n==name).ok_or("Unknown State boundary")?.0;
        feature["properties"]["name"]=json!(code);
    }
    Ok(geo)
}
pub fn packet(records:Vec<Value>,meta:Value)->Result<DataValue,String>{
    let mut rows=Bag::new();
    for (i,record) in records.iter().enumerate(){
        let mut node=BagNode::new(format!("r{i}"),genro_bag::Value::default());
        for (key,value) in record.as_object().ok_or("Invalid row")? {
            let item=if key=="period" {
                let date=NaiveDate::parse_from_str(value.as_str().ok_or("Invalid date")?,"%Y-%m-%d").map_err(|e|e.to_string())?;
                genro_bag::Value::from(genro_bag::genro_tytx::Value::Date(date))
            }else{genro_bag::Value::from(value.clone())};
            node.attrs.insert(key.clone(),item);
        }
        rows.append_node(node);
    }
    // Keep large GeoJSON values as JSON rather than expanding every coordinate
    // into the native typed-value tree. Row dates still use the native Bag codec.
    let mut result=vec![gramlot_rust_server::bag::BagNode::new("rows",DataValue::try_from(rows)?)];
    let Value::Object(metadata)=meta else{return Err("Invalid result metadata".into())};
    result.extend(metadata.into_iter().map(|(key,value)|gramlot_rust_server::bag::BagNode::new(key,value)));
    Ok(gramlot_rust_server::bag::Bag::from_iter(result).into())
}
pub fn annual(year:&str)->Result<DataValue,String>{
    if year.len()!=4||!year.bytes().all(|c|c.is_ascii_digit()){return Err("Year must contain four digits".into());}
    let y:i32=year.parse().map_err(|_|"Invalid year")?;
    if !(1901..=9998).contains(&y){return Err("Year outside supported date range".into());}
    let start=NaiveDate::from_ymd_opt(y-1,1,1).unwrap();let end=NaiveDate::from_ymd_opt(y+1,1,1).unwrap();
    let records=database::read_only(|tx|{
        let rows=tx.query("WITH annual AS (SELECT s.code,s.name,extract(year from i.date)::int AS year,sum(i.total) AS revenue,count(DISTINCT i.customer_id) AS customers FROM invc.invc_invoice i JOIN invc.invc_customer c ON c.id=i.customer_id JOIN invc.invc_state s ON s.code=c.state WHERE i.date >= $1 AND i.date < $2 GROUP BY s.code,s.name,extract(year from i.date)) SELECT c.code,c.name,c.revenue::float8,c.customers,p.revenue::float8,round(c.revenue/nullif(c.customers,0),2)::float8,round((c.revenue/nullif(p.revenue,0)-1)*100,2)::float8 FROM annual c LEFT JOIN annual p ON p.code=c.code AND p.year=c.year-1 WHERE c.year=$3 ORDER BY c.code",&[&start,&end,&y])?;
        let mut values=Vec::new();
        for row in rows {
            let previous:Option<f64>=row.get(4);let customers:i64=row.get(3);
            if previous.is_none()||previous==Some(0.0)||customers<=0{return Err("Previous-year total or distinct-customer denominator unavailable; previous data retained".into());}
            values.push(json!({"code":row.get::<_,String>(0),"territory":row.get::<_,String>(1),"revenue":row.get::<_,f64>(2),"customers":customers,"per_customer":row.get::<_,f64>(5),"change_pct":row.get::<_,f64>(6)}));
        }
        Ok(values)
    }).map_err(|e|e.to_string())?;
    let count=records.len();packet(records,json!({"period":format!("{y} vs {}",y-1),"count":count}))
}
pub fn timeline(grain:&str)->Result<DataValue,String>{
    if !["day","month"].contains(&grain){return Err("Choose day or month".into());}
    let start=std::time::Instant::now();
    let (mut records,summary)=database::read_only(|tx|{
        tx.batch_execute("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ")?;
        let s=tx.query_one("SELECT count(*),sum(total)::float8,min(date),max(date),(SELECT count(*) FROM invc.invc_invoice_row),sum(total)=(SELECT sum(tot_price) FROM invc.invc_invoice_row) FROM invc.invc_invoice",&[])?;
        let rows=tx.query("WITH lines AS (SELECT invoice_id,sum(quantity) AS units,count(*) AS line_count FROM invc.invc_invoice_row GROUP BY invoice_id) SELECT date_trunc($1,i.date)::date,s.code,s.name,sum(i.total)::float8,count(*),count(DISTINCT i.customer_id),sum(l.units)::float8,sum(l.line_count)::bigint FROM invc.invc_invoice i JOIN invc.invc_customer c ON c.id=i.customer_id JOIN invc.invc_state s ON s.code=c.state JOIN lines l ON l.invoice_id=i.id GROUP BY date_trunc($1,i.date),s.code,s.name ORDER BY 1,s.code",&[&grain])?;
        let records=rows.into_iter().map(|r|json!({"period":r.get::<_,NaiveDate>(0).to_string(),"code":r.get::<_,String>(1),"territory":r.get::<_,String>(2),"revenue":r.get::<_,f64>(3),"invoices":r.get::<_,i64>(4),"customers":r.get::<_,i64>(5),"units":r.get::<_,f64>(6) as i64,"invoice_lines":r.get::<_,i64>(7)})).collect::<Vec<_>>();
        Ok((records,json!({"source_invoices":s.get::<_,i64>(0),"total":s.get::<_,f64>(1),"first_date":s.get::<_,NaiveDate>(2).to_string(),"last_date":s.get::<_,NaiveDate>(3).to_string(),"source_lines":s.get::<_,i64>(4),"reconciled":s.get::<_,bool>(5)})))
    }).map_err(|e|e.to_string())?;
    let codes=records.iter().map(|r|r["code"].as_str().unwrap().to_string()).collect::<BTreeSet<_>>().into_iter().collect::<Vec<_>>();
    for r in &mut records{r["rank"]=json!(codes.iter().position(|c|c==r["code"].as_str().unwrap()).unwrap());}
    if summary["reconciled"]!=true||records.iter().map(|r|r["invoices"].as_i64().unwrap()).sum::<i64>()!=summary["source_invoices"].as_i64().unwrap()||records.iter().map(|r|r["invoice_lines"].as_i64().unwrap()).sum::<i64>()!=summary["source_lines"].as_i64().unwrap()||(records.iter().map(|r|r["revenue"].as_f64().unwrap()).sum::<f64>()-summary["total"].as_f64().unwrap()).abs()>0.005{return Err("Timeline totals do not reconcile with all source invoices and lines".into());}
    let mut meta=summary;meta.as_object_mut().unwrap().remove("reconciled");meta["count"]=json!(records.len());meta["grain"]=json!(grain);meta["query_ms"]=json!(start.elapsed().as_secs_f64()*1000.0);meta["prepare_ms"]=json!(0);
    packet(records,meta)
}
pub fn geography(state:&str,year:&str)->Result<DataValue,String>{
    let info=STATES.iter().find(|(code,_,_)|*code==state);
    if !state.is_empty()&&info.is_none(){return Err("Unknown Australian State".into());}
    if !["2022","2023","2024","2025"].contains(&year){return Err("Choose a year from 2022 to 2025".into());}
    let y:i32=year.parse().unwrap();let start=NaiveDate::from_ymd_opt(y,1,1).unwrap();let end=NaiveDate::from_ymd_opt(y+1,1,1).unwrap();
    let records=database::read_only(|tx|Ok(tx.query("SELECT c.state,c.suburb,sum(i.total)::float8,count(*),count(DISTINCT c.id) FROM invc.invc_invoice i JOIN invc.invc_customer c ON c.id=i.customer_id WHERE i.date >= $1 AND i.date < $2 AND ($3='' OR c.state=$3) GROUP BY c.state,c.suburb ORDER BY c.state,c.suburb",&[&start,&end,&state])?)).map_err(|e|e.to_string())?;
    let mut geo=if state.is_empty(){coded_geography()?}else{geo_file(&format!("sal/{state}.geojson"))?};
    let mut names:BTreeMap<String,Vec<String>>=BTreeMap::new();
    if let Some((_,_,suffix))=info {
        let features=geo["features"].as_array_mut().ok_or("Missing locality boundaries")?;features.retain(|f|!f["geometry"].is_null());
        for f in features {
            let name=f["properties"]["sal_name_2021"].as_str().ok_or("Missing locality name")?.to_string();
            let ending=format!(" ({suffix})");let base=name.strip_suffix(&ending).unwrap_or(&name).to_string();names.entry(base).or_default().push(name.clone());f["properties"]["name"]=json!(name);
        }
    }
    let mut totals:Vec<Value>=Vec::new();let mut unmatched=0;let mut unmatched_customers=0;let mut unmatched_revenue=0.0;let mut total=0.0;
    for record in records {
        let code:String=record.get(0);let suburb:Option<String>=record.get(1);let revenue:f64=record.get(2);let invoices:i64=record.get(3);let customers:i64=record.get(4);
        let state_name=STATES.iter().find(|(c,_,_)|*c==code).ok_or("Invoice references an unknown State")?.1;
        let matches=if state.is_empty(){vec![code]}else{names.get(suburb.as_deref().unwrap_or("")).cloned().unwrap_or_default()};let matched=matches.len()==1;
        let key=if matched{matches[0].clone()}else{let key=format!("unmatched-{unmatched}");unmatched+=1;unmatched_customers+=customers;unmatched_revenue+=revenue;key};
        let label=if state.is_empty(){state_name}else{suburb.as_deref().filter(|s|!s.is_empty()).unwrap_or("(missing locality)")};total+=revenue;
        if let Some(row)=totals.iter_mut().find(|r|r["code"]==key) {row["revenue"]=json!(row["revenue"].as_f64().unwrap()+revenue);row["invoices"]=json!(row["invoices"].as_i64().unwrap()+invoices);row["customers"]=json!(row["customers"].as_i64().unwrap()+customers);}
        else{totals.push(json!({"code":key,"territory":label,"map_label":if state.is_empty(){label}else{""},"revenue":revenue,"invoices":invoices,"customers":customers,"matched":if matched{"Yes"}else{"No"}}));}
    }
    for row in &mut totals{row["per_customer"]=json!(row["revenue"].as_f64().unwrap()/row["customers"].as_f64().unwrap());}
    let count=totals.len();packet(totals,json!({"state":state,"title":info.map(|i|i.1).unwrap_or("Australia"),"year":year,"count":count,"boundaries":geo["features"].as_array().unwrap().len(),"unmatched":unmatched,"unmatched_customers":unmatched_customers,"unmatched_revenue":unmatched_revenue,"total":total,"geoJSON":geo}))
}

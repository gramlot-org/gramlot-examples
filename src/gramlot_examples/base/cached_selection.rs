use std::{cmp::Ordering,time::Instant};
use chrono::NaiveDate;
use rust_decimal::Decimal;
use genro_bag::{Bag,BagNode,Value,Attrs,genro_tytx::Value as Scalar};
use gramlot_rust_server::{kw,page_store::{Factory,PageStore,Subscription,Publication}};
use postgres::{Client,NoTls};
#[path="database.rs"] mod database;
const FIELDS:[&str;10]=["id","customer_name","state","invoice_number","invoice_date","product_code","description","quantity","unit_price","tot_price"];
const LIMITS:[i64;11]=[100,500,1000,2000,5000,10000,20000,50000,100000,200000,500000];
const COLUMNS:&str="$id,@invoice_id.@customer_id.account_name AS customer_name,@invoice_id.@customer_id.state AS state,@invoice_id.inv_number AS invoice_number,@invoice_id.date AS invoice_date,@product_id.code AS product_code,@product_id.description AS description,$quantity,$unit_price,$tot_price";
pub const PAGE_STORE:Option<Factory>=Some(store);
fn receive(data:&mut Bag,payload:&Attrs,_:&str)->Result<Option<Publication>,String>{let mut request=Bag::new();for(k,v)in payload{request.set_item(k,v.clone()).map_err(|e|e.to_string())?;}data.set_item("request",request).map_err(|e|e.to_string())?;Ok(None)}
fn store()->PageStore {
    let mut random=[0u8;16];getrandom::fill(&mut random).expect("OS randomness");let owner=format!("grid_{}",random.iter().map(|b|format!("{b:02x}")).collect::<String>());
    let mut state=Selection{owner,client:None,table:None,limit:None,cached:false,records:vec![],resident:vec![],total:0,revision:0,seed:String::new(),sort:String::new(),timings:[0.0;4]};
    let mut data=Bag::new();data.set_item("selection_ready",true).unwrap();data.set_item("selection_window",Bag::new()).unwrap();
    PageStore::new(data,&[]).on("request",move|data|{
        let Some(Value::Bag(request))=data.get_item_static("request")else{return Ok(())};
        let result=state.window(&request).unwrap_or_else(|error|{let mut b=Bag::new();b.set_item("request_id",request.get_item_static("request_id").unwrap_or_default()).unwrap();b.set_item("error",error).unwrap();b});data.set_item("selection_window",result)
    }).with_subscriptions(&[Subscription{topic:"selection_request",run:receive}])
}
struct Selection{owner:String,client:Option<Client>,table:Option<asqueel::Table>,limit:Option<i64>,cached:bool,records:Vec<Attrs>,resident:Vec<Attrs>,total:i64,revision:i64,seed:String,sort:String,timings:[f64;4]}
fn text(b:&Bag,p:&str)->Result<String,String>{match b.get_item_static(p){Some(Value::Scalar(Scalar::Str(s)))=>Ok(s),_=>Err(format!("Invalid {p}"))}}
fn integer(b:&Bag,p:&str)->Result<i64,String>{match b.get_item_static(p){Some(Value::Scalar(Scalar::Int(v)))=>Ok(v),_=>Err(format!("Invalid {p}"))}}
fn elapsed(t:Instant)->f64{t.elapsed().as_secs_f64()*1000.0}
fn rows(records:Vec<postgres::Row>)->Result<Vec<Attrs>,String>{records.into_iter().map(|row|{
    let mut attrs=Attrs::new();for name in FIELDS {
        let value=match name {
            "invoice_date"=>row.try_get::<_,Option<NaiveDate>>(name).map(|v|v.map(|d|Scalar::Date(d).into())),
            "unit_price"|"tot_price"=>row.try_get::<_,Option<Decimal>>(name).map(|v|v.map(|d|Scalar::Decimal(d).into())),
            "quantity"=>row.try_get::<_,Option<i32>>(name).map(|v|v.map(Value::from)),
            _=>row.try_get::<_,Option<String>>(name).map(|v|v.map(Value::from)),
        }.map_err(|e|e.to_string())?;attrs.insert(name.into(),value.unwrap_or_default());
    }Ok(attrs)
}).collect()}
fn compare(a:&Value,b:&Value)->Ordering{match(a,b){
    (Value::Scalar(Scalar::Str(a)),Value::Scalar(Scalar::Str(b)))=>a.cmp(b),
    (Value::Scalar(Scalar::Int(a)),Value::Scalar(Scalar::Int(b)))=>a.cmp(b),
    (Value::Scalar(Scalar::Decimal(a)),Value::Scalar(Scalar::Decimal(b)))=>a.cmp(b),
    (Value::Scalar(Scalar::Date(a)),Value::Scalar(Scalar::Date(b)))=>a.cmp(b),
    _ if a==b=>Ordering::Equal,_ if *a==Value::default()=>Ordering::Greater,_ if *b==Value::default()=>Ordering::Less,_=>Ordering::Equal}}
impl Selection {
    fn connect(&mut self)->Result<(),String>{if self.client.is_none(){
        let dsn=std::env::var("ASQUEEL_PG_DSN").map_err(|_|"Missing database configuration")?;let mut client=Client::connect(&dsn,NoTls).map_err(|e|e.to_string())?;client.batch_execute("SET SESSION CHARACTERISTICS AS TRANSACTION READ WRITE").map_err(|e|e.to_string())?;
        self.table=Some(database::table("invc.invoice_row").map_err(|e|e.to_string())?);self.client=Some(client);
    }Ok(())}
    fn window(&mut self,request:&Bag)->Result<Bag,String>{
        let limit_text=text(request,"limit")?;let limit=limit_text.parse::<i64>().map_err(|_|"Invalid limit")?;let mut start=integer(request,"start")?;let count=integer(request,"count")?;
        if !LIMITS.contains(&limit)||limit.to_string()!=limit_text||start<0||!(1..=1000).contains(&count){return Err("Invalid selection bounds".into());}
        let refresh=match request.get_item_static("refresh"){None=>false,Some(Value::Scalar(Scalar::Bool(b)))=>b,_=>return Err("Invalid refresh".into())};
        let seed=text(request,"seed")?;let sorted=text(request,"sorted_by")?;let mut criteria=Vec::new();
        if !sorted.is_empty(){for part in sorted.split(','){let Some((field,direction))=part.split_once(':')else{return Err("Invalid sort column".into())};if !FIELDS.contains(&field)||!["a","d"].contains(&direction)||criteria.iter().any(|(f,_)|*f==field){return Err("Invalid sort column".into());}criteria.push((field,direction));}}
        self.connect()?;let client=self.client.as_mut().unwrap();let table=self.table.as_ref().unwrap();let key=format!("{}:rows",self.owner);let changed=refresh||self.limit!=Some(limit);
        if changed{
            let tick=Instant::now();let selected=client.query_one("SELECT count(*) FROM invc.invc_invoice_row",&[]).map_err(|e|e.to_string())?.get::<_,i64>(0).min(limit);self.timings=[elapsed(tick),0.0,0.0,0.0];let tick=Instant::now();
            if selected>100{self.total=table.fetch(client,kw!{columns:COLUMNS,order_by:"$id",limit:limit,destinationName:key.clone()}).map_err(|e|e.to_string())?;self.timings[1]=elapsed(tick);self.cached=true;self.records.clear();self.resident.clear();}
            else {if self.cached{asqueel::cached_fetch::cleanup(client,&self.owner).map_err(|e|e.to_string())?;}self.cached=false;self.records=rows(table.query(kw!{columns:COLUMNS,order_by:"$id",limit:limit}).map_err(|e|e.to_string())?.fetch(&mut *client).map_err(|e|e.to_string())?)?;self.total=self.records.len() as i64;}
            self.limit=Some(limit);self.revision+=1;
        }
        let criteria_changed=changed||seed!=self.seed||sorted!=self.sort;let records;let mut window_ms=0.0;
        if self.cached {
            let cached=table.cached(&key).map_err(|e|e.to_string())?;
            if changed||sorted!=self.sort{let tick=Instant::now();let order=criteria.iter().map(|(f,d)|format!("\"{f}\" {}",if *d=="a"{"ASC"}else{"DESC"})).collect::<Vec<_>>().join(", ");cached.sort(client,(!order.is_empty()).then_some(order.as_str())).map_err(|e|e.to_string())?;self.timings[3]=elapsed(tick);}
            if changed||seed!=self.seed{let tick=Instant::now();self.total=cached.search(client,(!seed.trim().is_empty()).then_some(seed.trim())).map_err(|e|e.to_string())?;self.timings[2]=elapsed(tick);}
            start=if criteria_changed{0}else{start.min((self.total-count).max(0))};let tick=Instant::now();records=rows(cached.fetch(client,kw!{start:start,count:count}).map_err(|e|e.to_string())?)?;window_ms=elapsed(tick);
        }else{
            if criteria_changed{let tick=Instant::now();let tokens=seed.split_whitespace().map(str::to_lowercase).collect::<Vec<_>>();self.resident=self.records.iter().filter(|row|{let text=row.values().filter_map(|v|if let Value::Scalar(Scalar::Str(s))=v{Some(s.as_str())}else{None}).collect::<Vec<_>>().join(" ").to_lowercase();tokens.iter().all(|t|text.contains(t))}).cloned().collect();self.timings[2]=elapsed(tick);let tick=Instant::now();self.resident.sort_by(|a,b|{for (field,direction) in &criteria{let order=compare(&a[*field],&b[*field]);if order!=Ordering::Equal{return if *direction=="a"{order}else{order.reverse()};}}Ordering::Equal});self.timings[3]=elapsed(tick);self.total=self.resident.len() as i64;}records=self.resident.clone();start=0;
        }
        if criteria_changed&&!changed{self.revision+=1;}self.seed=seed;self.sort=sorted.clone();
        let mut bag=Bag::new();for(i,attrs)in records.into_iter().enumerate(){let mut n=BagNode::new(format!("r{}",start+i as i64),Value::default());n.attrs=attrs;bag.append_node(n);}
        let mut result=Bag::new();let put=|e:genro_bag::BagError|e.to_string();result.set_item("request_id",request.get_item_static("request_id").unwrap_or_default()).map_err(put)?;result.set_item("rows",bag).map_err(put)?;
        for (k,v) in [("start",start),("total",self.total),("revision",self.revision)]{result.set_item(&format!("window.{k}"),v).map_err(put)?;}result.set_item("window.sortedBy",sorted).map_err(put)?;result.set_item("mode",if self.cached{"cachedFetch"}else{"resident"}).map_err(put)?;result.set_item("threshold",100).map_err(put)?;result.set_item("window_ms",window_ms).map_err(put)?;
        for (key,value) in ["count_ms","materialize_ms","search_ms","sort_ms"].into_iter().zip(self.timings){result.set_item(key,value).map_err(put)?;}Ok(result)
    }
}
impl Drop for Selection {
    fn drop(&mut self) {
        if let Some(mut client)=self.client.take() {
            let cached=self.cached;let owner=self.owner.clone();
            // Host disposal can run on a Tokio worker. The synchronous PostgreSQL
            // client and its runtime must be closed outside that async context.
            std::thread::spawn(move || {
                if cached {if let Err(error)=asqueel::cached_fetch::cleanup(&mut client,&owner){eprintln!("Cache cleanup failed: {error}");}}
                drop(client);
            });
        }
    }
}

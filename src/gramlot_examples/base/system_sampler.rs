use std::{collections::{BTreeMap,HashMap},time::Instant};
use sysinfo::{System,Networks,Disks,ProcessesToUpdate};
use serde_json::{json,Value as Json};
use gramlot_rust_server::page_store::{Bag,Factory,PageStore,Value};
use genro_bag::{BagNode,genro_tytx::Value as Scalar};

const PANELS: [&str;10] = ["cores","memory","processes","network","cpu","disk","capacity","interfaces","memory_history","process_memory"];
pub const PAGE_STORE: Option<Factory> = Some(store);
fn store()->PageStore {
    let mut data=Bag::new();
    data.set_item("control.running",true).unwrap();
    for (key,value) in [("interval","0.1"),("window","300"),("process_limit","20")] {data.set_item(&format!("control.{key}"),value).unwrap();}
    for (i,key) in PANELS.iter().enumerate(){data.set_item(&format!("control.panels.{key}"),i<4).unwrap();}
    data.set_item("metrics.samples",0).unwrap();data.set_item("clock",0).unwrap();data.set_item("error","").unwrap();
    let mut sampler=Sampler::new();
    PageStore::new(data,&[]).on("clock",move |data| {
        if !boolean(data,"control.running") {sampler.previous.clear();return Ok(());}
        match sampler.sample(data) {
            Ok(metrics)=>{
                for (key,value) in metrics {
                    if let Some(rows)=value.as_array(){
                        let mut bag=Bag::new();
                        for (i,row) in rows.iter().enumerate(){let mut node=BagNode::new(format!("r{i}"),Value::default());for (k,v) in row.as_object().unwrap(){node.attrs.insert(k.clone(),Value::from(v.clone()));}bag.append_node(node);}
                        data.set_item(&format!("metrics.{key}"),bag)?;
                    }else{data.set_item(&format!("metrics.{key}"),Value::from(value))?;}
                }
                data.set_item("error","")
            },
            Err(error)=>{data.set_item("error",error)?;data.set_item("control.running",false)}
        }
    })
}
fn boolean(data:&Bag,path:&str)->bool {matches!(data.get_item_static(path),Some(Value::Scalar(Scalar::Bool(true))))}
fn number(data:&Bag,path:&str)->Result<f64,String>{match data.get_item_static(path){Some(Value::Scalar(Scalar::Str(s)))=>s.parse().map_err(|_|format!("Invalid {path}")),_=>Err(format!("Invalid {path}"))}}
fn r(v:f64)->f64 {(v*100.0).round()/100.0}
fn gib(v:f64)->f64 {r(v/1073741824.0)}
struct Sampler {started:Instant, previous:HashMap<String,(f64,Vec<f64>)>, history:HashMap<String,Vec<Json>>,samples:i64,system:System,networks:Networks,disks:Disks}
impl Sampler {
    fn new()->Self{Self{started:Instant::now(),previous:HashMap::new(),history:HashMap::new(),samples:0,system:System::new(),networks:Networks::new(),disks:Disks::new()}}
    fn delta(&mut self,key:String,values:Vec<f64>,seconds:f64)->Vec<f64>{let old=self.previous.insert(key,(seconds,values.clone()));values.iter().enumerate().map(|(i,v)|old.as_ref().filter(|(t,_)|seconds>*t).map(|(t,prev)|(v-prev[i]).max(0.0)/(seconds-t)).unwrap_or(0.0)).collect()}
    fn history(&mut self,key:&str,mut row:Json,seconds:f64,window:f64)->Json{row["seconds"]=json!(seconds);let rows=self.history.entry(key.into()).or_default();rows.push(row);rows.retain(|r|r["seconds"].as_f64().unwrap()>=seconds-window);if rows.len()>1801{rows.drain(..rows.len()-1801);}json!(rows)}
    fn sample(&mut self,control:&Bag)->Result<BTreeMap<String,Json>,String>{
        let start=Instant::now();let seconds=self.started.elapsed().as_secs_f64();let window=number(control,"control.window")?;let limit=number(control,"control.process_limit")? as usize;
        if ![60.0,300.0,900.0].contains(&window)||![0,10,20,50].contains(&limit){return Err("Invalid history window or process limit".into());}
        let interval=number(control,"control.interval")?;if ![0.1,0.25,0.5,1.0].contains(&interval){return Err("Invalid sampling interval".into());}
        let visible=|key:&str|boolean(control,&format!("control.panels.{key}"));let mut m=BTreeMap::new();
        if visible("cores")||visible("cpu") {
            self.system.refresh_cpu_usage();
            let rows=self.system.cpus().iter().enumerate().map(|(i,cpu)|{
                let active=r(cpu.cpu_usage() as f64);
                json!({"core":i.to_string(),"active":active,"idle":r(100.0-active)})
            }).collect::<Vec<_>>();
            let cpu=r(rows.iter().map(|v|v["active"].as_f64().unwrap()).sum::<f64>()/rows.len().max(1) as f64);
            m.insert("cores".into(),json!(rows));m.insert("cpu_text".into(),json!(format!("{cpu}%")));m.insert("cpu_history".into(),self.history("cpu_history",json!({"cpu":cpu}),seconds,window));
        }
        if visible("memory")||visible("memory_history") {
            self.system.refresh_memory();
            let total=self.system.total_memory() as f64;let available=self.system.available_memory() as f64;
            let swap_total=self.system.total_swap() as f64;let swap_free=self.system.free_swap() as f64;
            let used=total-available;let swap=swap_total-swap_free;
            m.insert("memory_usage".into(),json!([{"kind":"Used","gib":gib(used)},{"kind":"Available","gib":gib(available)}]));m.insert("swap_usage".into(),json!([{"kind":"Used","gib":gib(swap)},{"kind":"Free","gib":gib(swap_free)}]));
            m.insert("ram_text".into(),json!(format!("{} / {} GiB",gib(used),gib(total))));m.insert("swap_text".into(),json!(format!("{} / {} GiB",gib(swap),gib(swap_total))));m.insert("memory_history".into(),self.history("memory_history",json!({"ram":r(100.0*used/total),"swap":if swap_total>0.0{r(100.0*swap/swap_total)}else{0.0}}),seconds,window));
        }
        if visible("processes")||visible("process_memory") {
            self.system.refresh_processes(ProcessesToUpdate::All,true);
            let mut rows=self.system.processes().iter().map(|(pid,p)|json!({
                "pid":pid.as_u32(),"name":p.name().to_string_lossy(),"state":p.status().to_string(),
                "cpu":r(p.cpu_usage() as f64),"memory_mib":r(p.memory() as f64/1048576.0)
            })).collect::<Vec<_>>();
            rows.sort_by(|a,b|b["cpu"].as_f64().unwrap().total_cmp(&a["cpu"].as_f64().unwrap()));
            m.insert("process_status".into(),json!(format!("{} accessible processes on this host",rows.len())));m.insert("processes".into(),json!(rows));rows.sort_by(|a,b|b["memory_mib"].as_f64().unwrap().total_cmp(&a["memory_mib"].as_f64().unwrap()));
            m.insert("process_memory".into(),json!(rows.iter().take(if limit==0{rows.len()}else{limit}).map(|p|json!({"process":format!("{} [{}]",p["name"].as_str().unwrap(),p["pid"]),"memory_mib":p["memory_mib"]})).collect::<Vec<_>>()));
        }
        if visible("network")||visible("interfaces") {
            let mut rows=Vec::new();let mut incoming=0.0;let mut outgoing=0.0;
            self.networks.refresh(true);
            let counters=self.networks.iter().map(|(name,n)|(name.clone(),vec![n.total_received() as f64,n.total_transmitted() as f64,n.total_packets_received() as f64,n.total_packets_transmitted() as f64])).collect::<Vec<_>>();
            for (name,values) in counters {let rate=self.delta(format!("net{name}"),values,seconds);incoming+=rate[0]/1024.0;outgoing+=rate[1]/1024.0;rows.push(json!({"interface":name,"download_kib":r(rate[0]/1024.0),"upload_kib":r(rate[1]/1024.0),"packets_received":r(rate[2]),"packets_sent":r(rate[3])}));}
            m.insert("interfaces".into(),json!(rows));m.insert("network_history".into(),self.history("network_history",json!({"download_kib":r(incoming),"upload_kib":r(outgoing)}),seconds,window));
        }
        if visible("disk")||visible("capacity") {self.disks.refresh(true);}
        if visible("disk") {
            let mut seen=std::collections::HashSet::new();
            let (mut reads,mut writes)=(0.0,0.0);
            for disk in self.disks.list() {
                // A device can have multiple mount points; count its IO only once.
                if !seen.insert(disk.name().to_os_string()){continue;}
                let usage=disk.usage();reads+=usage.total_read_bytes as f64;writes+=usage.total_written_bytes as f64;
            }
            let rate=self.delta("disk".into(),vec![reads,writes],seconds);
            m.insert("disk_history".into(),self.history("disk_history",json!({"read_mib":r(rate[0]/1048576.0),"write_mib":r(rate[1]/1048576.0)}),seconds,window));
            m.insert("disk_status".into(),json!("Device counters supplied by sysinfo; availability depends on OS and permissions."));
        }
        if visible("capacity") {
            let rows=self.disks.list().iter().map(|d|json!({"mount":d.mount_point().to_string_lossy(),"used":gib(d.total_space().saturating_sub(d.available_space()) as f64),"free":gib(d.available_space() as f64)})).collect::<Vec<_>>();
            m.insert("disk_usage".into(),json!(rows));
        }
        self.samples+=1;m.insert("samples".into(),json!(self.samples));m.insert("collection_ms".into(),json!(r(start.elapsed().as_secs_f64()*1000.0)));m.insert("updated".into(),json!(chrono::Utc::now().format("%H:%M:%S UTC").to_string()));Ok(m)
    }
}

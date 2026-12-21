use gramlot_rust_server::{kw, recipe::{El, Pane}, bag::{Bag, BagNode, DataValue}};
use serde_json::{json, Value};

pub fn fixture_geography() -> Value {
    json!({"type":"FeatureCollection","features":[
        {"type":"Feature","properties":{"name":"Alpha"},"geometry":{"type":"Polygon","coordinates":[[[0,0],[0.9,0],[0.9,1],[0,1],[0,0]]]}},
        {"type":"Feature","properties":{"name":"Beta"},"geometry":{"type":"Polygon","coordinates":[[[1,0],[1.9,0],[1.9,1],[1,1],[1,0]]]}}
    ]})
}

pub fn main(title: &str, row_mode: &str, geojson: Value) -> Vec<El> {
    let mut page=Vec::new();
    let mut pane=page.main(kw!{max_width:"1300px",margin:"24px auto",padding:"20px"});
    {
        let mut nav=pane.nav(kw!{display:"flex",gap:"20px"});
        for (href,label) in [("sales","Live Australian sales"),("attributes","Attributes fixture"),("values","Values fixture")] {nav.a(kw!{href:href}).set_text(label);}
    }
    pane.h1(kw!{}).set_text(title);
    pane.p(kw!{}).set_text("One server result, one grid and two independently configured charts. Reload replaces the data without rebuilding the components.");
    pane.dataSetter(kw!{destination_path:"report",value:Bag::from([BagNode::new("rows",Bag::default()),BagNode::new("period",json!("Not loaded")),BagNode::new("count",json!(0))])});
    pane.dataSetter(kw!{destination_path:"reload",value:0});pane.dataSetter(kw!{destination_path:"loading",value:false});pane.dataSetter(kw!{destination_path:"error",value:""});
    {
        let mut bar=pane.div(kw!{display:"flex",align_items:"center",gap:"12px",margin_bottom:"12px"});
        {
            let mut year=bar.select(kw!{value:"^year",default:"2025",lbl:"Year",lbl_position:"L",id:"report-year",disabled:"^loading"});
            for (value,label) in [("2025","2025"),("2024","2024"),("2023","2023"),("2030","2030 — empty result"),("2022","2022 — unavailable comparison")] {year.option(kw!{value:value}).set_text(label);}
        }
        bar.button(kw!{id:"reload-report",disabled:"^loading",action:"this.SET('reload',this.GET('reload')+1)"}).set_text("Reload from server");
        bar.span(kw!{id:"loaded-period"}).set_text("^report.period");
        bar.span(kw!{mask:"Territories: {}",id:"loaded-count"}).set_text("^report.count");
        bar.span(kw!{display:"^loading:={} ? 'inline' : 'none'",role:"status"}).set_text("Loading…");
    }
    pane.div(kw!{id:"report-error",role:"alert",color:"var(--gramlot-danger,#bd3344)"}).set_text("^error");
    {
        let mut frame=pane.frameGrid(kw!{storepath:"report.rows",rowMode:row_mode,searchOn:true,height:"240px",grid_id:"report-grid"});
        let mut grid=frame.grid();grid.set_attrs(kw!{nodeId:"reportGrid"});let mut columns=grid.r#struct(kw!{});
        for (field,name,width,dtype) in [("territory","Territory","28%","T"),("code","Code","8%","T"),("revenue","Billed","20%","N"),("customers","Customers","12%","L"),("per_customer","Per customer","18%","N"),("change_pct","Annual change %","14%","N")] {
            if dtype == "N" {
                columns.column(kw!{field:field,name:name,width:width,dtype:dtype,format:"0.00"});
            } else {
                columns.column(kw!{field:field,name:name,width:width,dtype:dtype});
            }
        }
    }
    for (key,kind,measure) in [("map","map","per_customer"),("bars","bar","revenue")] {
        let mut options = Vec::new();
        for (field,caption,color) in [("revenue","Billed total","#5470c6"),("customers","Distinct customers","#3ba272"),("per_customer","Billed per customer","#9a60b4"),("change_pct","Annual change (%)","#ee6666")] {
            options.push(BagNode::new(field, Bag::from([
                BagNode::new("caption", json!(caption)), BagNode::new("selected", json!(field == measure)),
                BagNode::new("color", json!(color)), BagNode::new("axis", json!("left")),
            ])));
        }
        let mut config = vec![
            BagNode::new("chartType", json!(kind)),
            BagNode::new("captionField", json!(if key == "map" { "territory" } else { "code" })),
            BagNode::new("mapValueField", json!(measure)),
            BagNode::new("mapLabelField", json!("code")),
            BagNode::new("seriesOptions", Bag::from_iter(options)),
        ];
        if key == "map" {
            config.push(BagNode::new("geoJSON", geojson.clone()));
        }
        pane.dataSetter(kw!{destination_path:format!("{key}.config"),value:Bag::from_iter(config)});
    }
    {
        let mut charts=pane.div(kw!{display:"grid",grid_template_columns:"repeat(auto-fit,minmax(420px,1fr))",gap:"16px",margin_top:"18px"});
        for key in ["map","bars"] {
            let mut part=charts.section(kw!{min_width:0});part.h2(kw!{font_size:"18px"}).set_text(if key=="map" {"Territory comparison"} else {"Selected values"});
            part.chartPane(kw!{storepath:"report.rows",configpath:format!("{key}.config"),rowMode:row_mode,gridId:"reportGrid",id:format!("{key}-pane"),height:"420px"});
        }
    }
    pane.p(kw!{}).set_text("Filtering the grid filters both charts. An empty result preserves configuration; a failed request preserves the last successful result. The displayed period always belongs to the loaded data.");
    pane.dataRpc(kw!{method:"load_report",result_path:"report",year:"=year",reload:"^reload",_onBuilt:true,
        _onCalling:"this.SET('loading',true);this.SET('error','')",_onResult:"this.SET('loading',false)",_onError:"this.SET('loading',false);this.SET('error',error.message)"});
    page
}

pub fn fixture(year:&str, row_mode:&str)->Result<DataValue,String> {
    if !["2022","2023","2024","2025","2030"].contains(&year) {return Err("Unknown fixture year".into());}
    if year=="2022" {return Err("Previous-year comparison unavailable; previous data retained".into());}
    let number: i32=year.parse().map_err(|_|"Unknown fixture year")?;
    let mut rows=Vec::new();
    if year!="2030" {
        for (i,(territory,code)) in [("Alpha","A"),("Beta","B")].iter().enumerate() {
            let revenue=(number-2020)*(i as i32+1)*100;
            let mut record=json!({"territory":territory,"code":code,"revenue":revenue,"customers":10+i,"per_customer":revenue as f64/(10+i) as f64,"change_pct":if i==0 {5} else {-5}});
            if year=="2023" {record.as_object_mut().unwrap().remove("per_customer");record["units"]=json!((i+1)*25);}
            let node=if row_mode=="values" {
                BagNode::new(format!("r{i}"), record.as_object().unwrap().iter().map(|(k,v)|BagNode::new(k,v.clone())).collect::<Bag>())
            } else {
                let mut node=BagNode::new(format!("r{i}"),Value::Null);
                for (key,value) in record.as_object().unwrap() {node=node.attr(key,value.clone());}
                node
            };
            rows.push(node);
        }
    }
    Ok(DataValue::Bag(Bag::from([BagNode::new("count",json!(rows.len())),BagNode::new("rows",rows.into_iter().collect::<Bag>()),BagNode::new("period",json!(format!("{year} vs {}",number-1)))])))
}

use gramlot_rust_server::{kw, recipe::{El,Pane}};
use genro_bag::{Bag,BagNode,Value};
use serde_json::json;
use chrono::NaiveDate;
pub fn main()->Vec<El>{
    let mut page=Vec::new();let mut pane=page.main(kw!{max_width:"1200px",margin:"20px auto",padding:"16px"});
    pane.h1(kw!{}).set_text("Monthly sales snapshots");
    pane.p(kw!{}).set_text("Move the slider or press Play / Pause. Each frame shows the prepared rows for one month; the chart does not aggregate them.");
    let mut rows=Bag::new();
    for month in 1..=12 {for (rank,region) in ["North","South","East","West"].iter().enumerate(){
        let mut row=BagNode::new(format!("m{month}_{rank}"),Value::default());
        row.attrs.insert("period".into(),Value::from(genro_bag::genro_tytx::Value::Date(NaiveDate::from_ymd_opt(2026,month,15).unwrap())));
        for (k,v) in json!({"region":region,"rank":rank,"revenue":1000+rank*350+month as usize*(90+rank*30),"margin":180+rank*50+month as usize*20}).as_object().unwrap(){row.attrs.insert(k.clone(),Value::from(v.clone()));}
        rows.append_node(row);
    }}
    let mut config=json!({"engine":"echarts","chartType":"bar","captionField":"region","timeField":"period","timeStep":"month","timeSpeed":0.5,"seriesOptions":{}});
    for field in ["revenue","margin","rank"]{config["seriesOptions"][field]=json!({"selected":field=="revenue"});}
    pane.dataSetter(kw!{destination_path:"sales.rows",value:gramlot_rust_server::recipe::AttrValue::try_from(rows).expect("Typed snapshot rows")});pane.dataSetter(kw!{destination_path:"sales.chart",value:config});
    pane.chartPane(kw!{storepath:"sales.rows",configpath:"sales.chart",id:"temporal-pane",height:"550px"});
    pane.p(kw!{}).set_text("Use Chart settings to choose the date field and period. Off restores all rows. For uPlot select Lines and Rank as the category field; its numeric-X requirement remains unchanged.");
    page
}

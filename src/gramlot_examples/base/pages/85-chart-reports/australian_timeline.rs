use gramlot_rust_server::{kw,recipe::{El,Pane},Endpoint,PageState,bag::DataValue};
use serde_json::{json,Value};
#[path="../../report_data.rs"] mod provider;
pub fn main()->Vec<El>{
    let mut page=Vec::new();let mut pane=page.main(kw!{max_width:"1400px",margin:"20px auto",padding:"16px"});
    pane.h1(kw!{}).set_text("Australian sales · temporal snapshots");
    pane.p(kw!{}).set_text("Complete read-only invoice data, prepared by period and territory on the server. Search the grid to filter the chart. Revenue and invoice count use separate fixed axes.");
    pane.dataSetter(kw!{destination_path:"sales",value:json!({"rows":{},"count":0,"source_lines":0,"source_invoices":0})});
    pane.dataSetter(kw!{destination_path:"reload",value:0});pane.dataSetter(kw!{destination_path:"loading",value:false});pane.dataSetter(kw!{destination_path:"error",value:""});
    {
        let mut bar=pane.div(kw!{display:"flex",align_items:"center",gap:"12px"});
        {let mut control=bar.select(kw!{id:"sales-grain",value:"^grain",default:"month",lbl:"Prepared data",lbl_position:"L",disabled:"^loading",width:"200px",flex_shrink:"0"});control.option(kw!{value:"month"}).set_text("Monthly totals");control.option(kw!{value:"day"}).set_text("Daily totals");}
        bar.button(kw!{id:"sales-reload",disabled:"^loading",white_space:"nowrap",action:"this.SET('reload',this.GET('reload')+1)"}).set_text("Reload data");
        bar.span(kw!{display:"^loading:={} ? 'inline' : 'none'"}).set_text("Loading…");
    }
    pane.div(kw!{id:"sales-error",role:"alert"}).set_text("^error");
    {let mut counts=pane.div(kw!{display:"flex",gap:"16px",margin:"10px 0"});for(key,mask)in[("source_lines","Invoice lines: {}"),("source_invoices","Invoices: {}"),("count","Chart store rows: {}")]{counts.span(kw!{mask:mask,id:format!("sales-{key}")}).set_text(format!("^sales.{key}"));}}
    {
        let mut frame=pane.frameGrid(kw!{storepath:"sales.rows",rowMode:"attributes",searchOn:true,height:"230px",grid_id:"sales-grid"});let mut grid=frame.grid();grid.set_attrs(kw!{nodeId:"salesGrid"});let mut cols=grid.r#struct(kw!{});
        for(field,name,width,dtype)in[("period","Period","14%","D"),("territory","Territory","26%","T"),("revenue","Billed total","18%","N"),("invoices","Invoices","12%","L"),("units","Units","16%","L"),("customers","Customers per period","14%","L")]{cols.column(kw!{field:field,name:name,width:width,dtype:dtype});}
    }
    let mut config=json!({"chartType":"bar","captionField":"code","timeField":"period","timeStep":"month","timeSpeed":0.5,"seriesOptions":{}});
    for(field,color,axis,selected)in[("revenue","#5470c6","left",true),("invoices","#ee6666","right",true),("units","#3ba272","right",false),("customers","#9a60b4","right",false),("rank","#73c0de","left",false),("invoice_lines","#fac858","right",false)]{config["seriesOptions"][field]=json!({"selected":selected,"color":color,"axis":axis});}
    pane.dataSetter(kw!{destination_path:"salesChart",value:config});pane.chartPane(kw!{storepath:"sales.rows",configpath:"salesChart",gridId:"salesGrid",id:"sales-pane",height:"520px"});
    pane.p(kw!{}).set_text("Daily/monthly selects server-prepared totals. Temporal Period only selects snapshots; it never aggregates them. For uPlot choose Lines and Rank as the category field. Customer counts are distinct within each period and territory, not additive across periods.");
    pane.dataRpc(kw!{method:"load_sales",result_path:"sales",grain:"^grain",reload:"^reload",_onBuilt:true,_onCalling:"this.SET('loading',true);this.SET('error','')",_onResult:"this.SET('salesChart.timeStep',this.GET('sales.grain'));this.SET('loading',false)",_onError:"this.SET('loading',false);this.SET('error',error.message)"});
    page
}
fn load_sales(_: &PageState,p:&Value)->Result<DataValue,String>{provider::timeline(p["grain"].as_str().unwrap_or_default())}
pub const ENDPOINTS:&[Endpoint]=&[Endpoint::new("load_sales",load_sales)];

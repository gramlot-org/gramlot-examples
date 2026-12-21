use gramlot_rust_server::{kw,recipe::{El,Pane},Endpoint,PageState,bag::DataValue};
use serde_json::{json,Value};
#[path="../../../base/report_data.rs"] mod provider;
pub fn main()->Vec<El>{
    let mut page=Vec::new();let mut pane=page.main(kw!{max_width:"1400px",margin:"16px auto",padding:"16px"});
    pane.h1(kw!{}).set_text("Australian sales · States and suburbs");
    pane.p(kw!{}).set_text("Click a State to explore its suburbs. Use Australia to return. The year, measure and grid filter remain unchanged.");
    pane.dataSetter(kw!{destination_path:"sales",value:json!({"rows":{},"title":"Australia","state":"","count":0,"unmatched":0,"boundaries":0})});
    pane.dataSetter(kw!{destination_path:"state",value:""});pane.dataSetter(kw!{destination_path:"loading",value:false});pane.dataSetter(kw!{destination_path:"error",value:""});
    {let mut bar = pane.menu(kw! { presentation: "bar", aria_label: "Map navigation" });
        bar.menuline(kw! { caption: "Australia", id:"geo-home",disabled:"^loading",action:"this.SET('state','')" });
        bar.menuline(kw! { group: true }).span(kw!{display:"^state:={} ? '' : 'none'"}).set_text("›");bar.menuline(kw! { group: true }).strong(kw!{id:"geo-title",display:"^state:={} ? '' : 'none'"}).set_text("^sales.title");bar.spacer(kw! { flex: 1 });
        bar.menuline(kw! { group: true }).filteringSelect(kw! { id:"geo-year",value:"^year",default:"2025",lbl:"Year",lbl_position:"L",disabled:"^loading",width:"100px",
            values: "2022,2023,2024,2025" });
        bar.menuline(kw! { group: true }).span(kw!{display:"^loading:={} ? '' : 'none'"}).set_text("Loading…");
    }
    pane.div(kw!{id:"geo-error",role:"alert"}).set_text("^error");
    {let mut stats=pane.div(kw!{display:"flex",flex_wrap:"wrap",gap:"16px",font_size:"12px",margin_bottom:"8px"});
        stats.span(kw!{mask:"Boundaries: {}"}).set_text("^sales.boundaries");stats.span(kw!{mask:"Sales areas: {}"}).set_text("^sales.count");stats.span(kw!{mask:"Unmatched localities: {}",id:"geo-unmatched"}).set_text("^sales.unmatched");stats.span(kw!{mask:"Customers outside matched areas: {}"}).set_text("^sales.unmatched_customers");
    }
    pane.p(kw!{font_size:"12px"}).set_text("Unmatched localities remain in the table and totals; they are not assigned to a different area. Grey areas have no matched sales. Labels show values where space permits; hover for exact values and zoom to inspect dense urban areas. Chart settings also offers 3D bars on map with a configurable baseline. Search uses the same filter at both levels.");
    {let mut frame=pane.frameGrid(kw!{storepath:"sales.rows",rowMode:"attributes",searchOn:true,height:"180px",grid_id:"geography-grid"});let mut grid=frame.grid();grid.set_attrs(kw!{nodeId:"geographyGrid"});let mut cols=grid.r#struct(kw!{});
        for(field,name,width,dtype)in[("territory","Territory / suburb","36%","T"),("revenue","Revenue","23%","N"),("invoices","Invoices","13%","L"),("customers","Customers","13%","L"),("matched","Mapped","15%","T")] {
            if dtype == "N" {
                cols.column(kw!{field:field,name:name,width:width,dtype:dtype,format:"0.00"});
            } else {
                cols.column(kw!{field:field,name:name,width:width,dtype:dtype});
            }
        }
    }
    let mut config=json!({"chartType":"map","captionField":"code","mapLabelField":"territory","mapLabelMode":"nameValue","mapValueField":"revenue","geoJSON":provider::coded_geography().expect("Host must provide Australian boundaries"),"seriesOptions":{}});
    for(field,caption,color)in[("revenue","Revenue","#5470c6"),("invoices","Invoices","#ee6666"),("customers","Customers","#3ba272"),("per_customer","Revenue per customer","#9a60b4")]{config["seriesOptions"][field]=json!({"caption":caption,"selected":field=="revenue","color":color,"axis":"left"});}
    pane.dataSetter(kw!{destination_path:"mapChart",value:config});pane.chartPane(kw!{storepath:"sales.rows",configpath:"mapChart",gridId:"geographyGrid",id:"geography-pane",height:"620px"});
    pane.p(kw!{font_size:"11px"}).set_text("Locality boundaries: Australian Bureau of Statistics, ASGS Edition 3, SAL 2021. Simplified for display; statistical approximations, not legal boundaries.");
    pane.a(kw!{href:"https://geo.abs.gov.au/arcgis/rest/services/ASGS2021/SAL/MapServer",target:"_blank"}).set_text("ABS boundary source");
    pane.dataController(kw!{script:"if(territory && !this.GET('state') && !this.GET('loading'))this.SET('state',territory);",territory:"^mapChart.selectedTerritory"});
    pane.dataRpc(kw!{method:"load_geography",result_path:"sales",state:"^state",year:"^year",_onBuilt:true,_onCalling:"this.SET('loading',true);this.SET('error','');this.SET('mapChart.selectedTerritory','')",_onResult:"this.SET('mapChart.geoJSON',this.GET('sales.geoJSON'));this.SET('loading',false)",_onError:"this.SET('loading',false);this.SET('error',error.message)"});
    page
}
fn load_geography(_: &PageState,p:&Value)->Result<DataValue,String>{provider::geography(p["state"].as_str().unwrap_or_default(),p["year"].as_str().unwrap_or_default())}
pub const ENDPOINTS:&[Endpoint]=&[Endpoint::new("load_geography",load_geography)];

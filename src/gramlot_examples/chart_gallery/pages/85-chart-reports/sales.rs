use gramlot_rust_server::{Endpoint, PageState, bag::DataValue, recipe::El};
use serde_json::Value;
#[path="../../../base/chart_report.rs"] mod report;
#[path="../../../base/report_data.rs"] mod provider;
pub fn main()->Vec<El> {report::main("Live Australian sales · reusable charts","attributes",provider::state_geography().expect("Host must provide Australian boundaries"))}
fn load_report(_: &PageState,p:&Value)->Result<DataValue,String>{provider::annual(p["year"].as_str().unwrap_or_default())}
pub const ENDPOINTS:&[Endpoint]=&[Endpoint::new("load_report",load_report)];

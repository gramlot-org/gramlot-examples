use gramlot_rust_server::{Endpoint, PageState, bag::DataValue, recipe::El};
use serde_json::Value;
#[path="../../../base/chart_report.rs"] mod report;
pub fn main()->Vec<El> {report::main("Chart qualification · attributes rows", "attributes", report::fixture_geography())}
fn load_report(_: &PageState, p:&Value)->Result<DataValue,String> {report::fixture(p["year"].as_str().unwrap_or_default(),"attributes")}
pub const ENDPOINTS:&[Endpoint]=&[Endpoint::new("load_report",load_report)];

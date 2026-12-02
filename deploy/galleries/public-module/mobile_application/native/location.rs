use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"deviceAttach", _init:true, notificationId:1, notificationTitle:"Gramlot PoC", notificationBody:"This notification comes from Data. Tap to return to the example.", notificationDelay:5});
    root.dataController(kw!{func:"deviceOpenShortcut", request:"^gramlot.device.shortcuts.request"});
    root.dataController(kw!{func:"deviceLifecycleEvent", sequence:"^gramlot.device.lifecycle.sequence", event:"=gramlot.device.lifecycle.event"});
    let mut node4 = root.main(kw!{class:"device-page"});
    node4.p(kw!{class:"eyebrow"}).set_text("GRAMLOT / MOBILE APPLICATION");
    node4.h1(kw!{}).set_text("Geolocation");
    let mut node7 = node4.nav(kw!{});
    node7.a(kw!{href:"./index"}).set_text("All examples");
    let mut node9 = node4.section(kw!{class:"device-card"});
    node9.h2(kw!{}).set_text("Location");
    node9.checkbox(kw!{value:"^gramlot.device.location?enabled", mode:"switch", label:"Enable continuous updates"});
    let mut node12 = node9.p(kw!{class:"listening"});
    node12.span(kw!{}).set_text("Watching: ");
    node12.span(kw!{}).set_text("^gramlot.device.location?watching");
    node9.button(kw!{action:"deviceRefresh", name:"location"}).set_text("Read location");
    node9.button(kw!{action:"deviceInvalidate", name:"location"}).set_text("Invalidate cache");
    let mut node17 = node9.dl(kw!{});
    node17.dt(kw!{}).set_text("latitude");
    node17.dd(kw!{}).set_text("^gramlot.device.location.latitude");
    node17.dt(kw!{}).set_text("longitude");
    node17.dd(kw!{}).set_text("^gramlot.device.location.longitude");
    node17.dt(kw!{}).set_text("accuracy");
    node17.dd(kw!{}).set_text("^gramlot.device.location.accuracy");
    node17.dt(kw!{}).set_text("timestamp");
    node17.dd(kw!{}).set_text("^gramlot.device.location.timestamp");
    let mut node26 = node9.div(kw!{class:"device-state"});
    node26.strong(kw!{}).set_text("Status: ");
    node26.span(kw!{}).set_text("^gramlot.device.location?status");
    node26.dataFormula(kw!{func:"deviceError", error:"^gramlot.device.location?error", result_path:"view.location.error"});
    node26.p(kw!{class:"error"}).set_text("^view.location.error");
    node4.p(kw!{class:"note"}).set_text("Location stays on the device: this page does not send it to the server.");
    let mut node32 = node4.nav(kw!{});
    node32.a(kw!{href:"./index"}).set_text("All examples");
    node32.a(kw!{href:"https://gallery-py.gramlot.dev/"}).set_text("Official gallery");
    root
}

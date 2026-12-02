use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"deviceAttach", _init:true, notificationId:1, notificationTitle:"Gramlot PoC", notificationBody:"This notification comes from Data. Tap to return to the example.", notificationDelay:5});
    root.dataController(kw!{func:"deviceOpenShortcut", request:"^gramlot.device.shortcuts.request"});
    root.dataController(kw!{func:"deviceLifecycleEvent", sequence:"^gramlot.device.lifecycle.sequence", event:"=gramlot.device.lifecycle.event"});
    let mut node4 = root.main(kw!{class:"device-page"});
    node4.p(kw!{class:"eyebrow"}).set_text("GRAMLOT / MOBILE APPLICATION");
    node4.h1(kw!{}).set_text("Network");
    let mut node7 = node4.nav(kw!{});
    node7.a(kw!{href:"./index"}).set_text("All examples");
    let mut node9 = node4.section(kw!{class:"device-card"});
    node9.h2(kw!{}).set_text("Network");
    node9.p(kw!{}).set_text("Events update Data automatically. Connected indicates a network connection, not server reachability.");
    let mut node12 = node9.dl(kw!{});
    node12.dt(kw!{}).set_text("connected");
    node12.dd(kw!{}).set_text("^gramlot.device.network.connected");
    node12.dt(kw!{}).set_text("type");
    node12.dd(kw!{}).set_text("^gramlot.device.network.type");
    let mut node17 = node9.div(kw!{class:"device-state"});
    node17.strong(kw!{}).set_text("Status: ");
    node17.span(kw!{}).set_text("^gramlot.device.network?status");
    node17.dataFormula(kw!{func:"deviceError", error:"^gramlot.device.network?error", result_path:"view.network.error"});
    node17.p(kw!{class:"error"}).set_text("^view.network.error");
    node9.span(kw!{}).set_text("Listening: ");
    node9.span(kw!{}).set_text("^gramlot.device.network?listening");
    let mut node24 = node4.nav(kw!{});
    node24.a(kw!{href:"./index"}).set_text("All examples");
    node24.a(kw!{href:"https://gallery-py.gramlot.dev/"}).set_text("Official gallery");
    root
}

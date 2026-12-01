use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"deviceAttach", _init:true, notificationId:1, notificationTitle:"Gramlot PoC", notificationBody:"This notification comes from Data. Tap to return to the example.", notificationDelay:5});
    root.dataController(kw!{func:"deviceOpenShortcut", request:"^gramlot.device.shortcuts.request"});
    root.dataController(kw!{func:"deviceLifecycleEvent", sequence:"^gramlot.device.lifecycle.sequence", event:"=gramlot.device.lifecycle.event"});
    let mut node4 = root.main(kw!{class:"device-page"});
    node4.p(kw!{class:"eyebrow"}).set_text("GRAMLOT / MOBILE APPLICATION");
    node4.h1(kw!{}).set_text("App information");
    let mut node7 = node4.nav(kw!{});
    node7.a(kw!{href:"./index"}).set_text("All examples");
    let mut node9 = node4.section(kw!{class:"device-card"});
    node9.h2(kw!{}).set_text("App information");
    node9.button(kw!{action:"deviceRefresh", name:"appinfo"}).set_text("Refresh appinfo");
    let mut node12 = node9.dl(kw!{});
    node12.dt(kw!{}).set_text("id");
    node12.dd(kw!{}).set_text("^gramlot.device.appinfo.id");
    node12.dt(kw!{}).set_text("name");
    node12.dd(kw!{}).set_text("^gramlot.device.appinfo.name");
    node12.dt(kw!{}).set_text("version");
    node12.dd(kw!{}).set_text("^gramlot.device.appinfo.version");
    node12.dt(kw!{}).set_text("build");
    node12.dd(kw!{}).set_text("^gramlot.device.appinfo.build");
    let mut node21 = node9.div(kw!{class:"device-state"});
    node21.strong(kw!{}).set_text("Status: ");
    node21.span(kw!{}).set_text("^gramlot.device.appinfo?status");
    node21.dataFormula(kw!{func:"deviceError", error:"^gramlot.device.appinfo?error", result_path:"view.appinfo.error"});
    node21.p(kw!{class:"error"}).set_text("^view.appinfo.error");
    let mut node26 = node4.nav(kw!{});
    node26.a(kw!{href:"./index"}).set_text("All examples");
    node26.a(kw!{href:"https://gallery-py.gramlot.dev/"}).set_text("Official gallery");
    root
}

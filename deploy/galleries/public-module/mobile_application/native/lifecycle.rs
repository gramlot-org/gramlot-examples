use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"deviceAttach", _init:true, notificationId:1, notificationTitle:"Gramlot PoC", notificationBody:"This notification comes from Data. Tap to return to the example.", notificationDelay:5});
    root.dataController(kw!{func:"deviceOpenShortcut", request:"^gramlot.device.shortcuts.request"});
    root.dataController(kw!{func:"deviceLifecycleEvent", sequence:"^gramlot.device.lifecycle.sequence", event:"=gramlot.device.lifecycle.event"});
    let mut node4 = root.main(kw!{class:"device-page"});
    node4.p(kw!{class:"eyebrow"}).set_text("GRAMLOT / MOBILE APPLICATION");
    node4.h1(kw!{}).set_text("App lifecycle");
    let mut node7 = node4.nav(kw!{});
    node7.a(kw!{href:"./index"}).set_text("All examples");
    let mut node9 = node4.section(kw!{class:"device-card"});
    node9.h2(kw!{}).set_text("App lifecycle");
    node9.p(kw!{}).set_text("Go to the Home Screen and return to the app: a dataController counts pauses and resumes. Active=false can also indicate an open iOS sheet.");
    let mut node12 = node9.dl(kw!{});
    node12.dt(kw!{}).set_text("active");
    node12.dd(kw!{}).set_text("^gramlot.device.lifecycle.active");
    node12.dt(kw!{}).set_text("event");
    node12.dd(kw!{}).set_text("^gramlot.device.lifecycle.event");
    node12.dt(kw!{}).set_text("sequence");
    node12.dd(kw!{}).set_text("^gramlot.device.lifecycle.sequence");
    let mut node19 = node9.div(kw!{class:"device-state"});
    node19.strong(kw!{}).set_text("Status: ");
    node19.span(kw!{}).set_text("^gramlot.device.lifecycle?status");
    node19.dataFormula(kw!{func:"deviceError", error:"^gramlot.device.lifecycle?error", result_path:"view.lifecycle.error"});
    node19.p(kw!{class:"error"}).set_text("^view.lifecycle.error");
    node9.span(kw!{}).set_text("Listening: ");
    node9.span(kw!{}).set_text("^gramlot.device.lifecycle?listening");
    node9.p(kw!{}).set_text("Pauses observed by the page:");
    node9.span(kw!{}).set_text("^view.lifecycle.pauses");
    node9.p(kw!{}).set_text("Resumes observed by the page:");
    node9.span(kw!{}).set_text("^view.lifecycle.resumes");
    let mut node30 = node4.nav(kw!{});
    node30.a(kw!{href:"./index"}).set_text("All examples");
    node30.a(kw!{href:"https://gallery-py.gramlot.dev/"}).set_text("Official gallery");
    root
}

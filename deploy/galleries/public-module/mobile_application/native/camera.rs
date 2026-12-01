use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"deviceAttach", _init:true, notificationId:1, notificationTitle:"Gramlot PoC", notificationBody:"This notification comes from Data. Tap to return to the example.", notificationDelay:5});
    root.dataController(kw!{func:"deviceOpenShortcut", request:"^gramlot.device.shortcuts.request"});
    root.dataController(kw!{func:"deviceLifecycleEvent", sequence:"^gramlot.device.lifecycle.sequence", event:"=gramlot.device.lifecycle.event"});
    let mut node4 = root.main(kw!{class:"device-page"});
    node4.p(kw!{class:"eyebrow"}).set_text("GRAMLOT / MOBILE APPLICATION");
    node4.h1(kw!{}).set_text("Camera and photo library");
    let mut node7 = node4.nav(kw!{});
    node7.a(kw!{href:"./index"}).set_text("All examples");
    let mut node9 = node4.section(kw!{class:"device-card"});
    node9.h2(kw!{}).set_text("Camera and photo library");
    node9.p(kw!{}).set_text("Take or choose a library photo: the preview uses the same Data and is not sent to the server. Cancelling keeps the last valid photo.");
    node9.dataFormula(kw!{func:"devicePending", status:"^gramlot.device.camera?status", result_path:"view.camera.pending"});
    node9.button(kw!{action:"deviceCapture", disabled:"^view.camera.pending"}).set_text("Take photo");
    node9.button(kw!{action:"deviceChoosePhoto", disabled:"^view.camera.pending"}).set_text("Choose from library");
    node9.img(kw!{src:"^gramlot.device.camera.url", alt:"Last photo preview", class:"device-photo"});
    let mut node16 = node9.dl(kw!{});
    node16.dt(kw!{}).set_text("format");
    node16.dd(kw!{}).set_text("^gramlot.device.camera.format");
    let mut node19 = node9.div(kw!{class:"device-state"});
    node19.strong(kw!{}).set_text("Status: ");
    node19.span(kw!{}).set_text("^gramlot.device.camera?status");
    node19.dataFormula(kw!{func:"deviceError", error:"^gramlot.device.camera?error", result_path:"view.camera.error"});
    node19.p(kw!{class:"error"}).set_text("^view.camera.error");
    let mut node24 = node4.nav(kw!{});
    node24.a(kw!{href:"./index"}).set_text("All examples");
    node24.a(kw!{href:"https://gallery-py.gramlot.dev/"}).set_text("Official gallery");
    root
}

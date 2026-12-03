use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"deviceAttach", _init:true, notificationId:1, notificationTitle:"Gramlot PoC", notificationBody:"This notification comes from Data. Tap to return to the example.", notificationDelay:5});
    root.dataController(kw!{func:"deviceOpenShortcut", request:"^gramlot.device.shortcuts.request"});
    root.dataController(kw!{func:"deviceLifecycleEvent", sequence:"^gramlot.device.lifecycle.sequence", event:"=gramlot.device.lifecycle.event"});
    let mut node4 = root.main(kw!{class:"device-page"});
    node4.p(kw!{class:"eyebrow"}).set_text("GRAMLOT / MOBILE APPLICATION");
    node4.h1(kw!{}).set_text("Face ID / Touch ID");
    let mut node7 = node4.nav(kw!{});
    node7.a(kw!{href:"./index"}).set_text("All examples");
    let mut node9 = node4.section(kw!{class:"device-card"});
    node9.h2(kw!{}).set_text("Face ID / Touch ID");
    node9.p(kw!{}).set_text("Local biometric verification: the result is written to Data without logging into the site.");
    node9.dataFormula(kw!{func:"devicePending", status:"^gramlot.device.biometrics?status", result_path:"view.biometrics.pending"});
    node9.button(kw!{action:"deviceVerifyBiometrics", disabled:"^view.biometrics.pending"}).set_text("Verify Face ID / Touch ID");
    let mut node14 = node9.dl(kw!{});
    node14.dt(kw!{}).set_text("verified");
    node14.dd(kw!{}).set_text("^gramlot.device.biometrics.verified");
    let mut node17 = node9.div(kw!{class:"device-state"});
    node17.strong(kw!{}).set_text("Status: ");
    node17.span(kw!{}).set_text("^gramlot.device.biometrics?status");
    node17.dataFormula(kw!{func:"deviceError", error:"^gramlot.device.biometrics?error", result_path:"view.biometrics.error"});
    node17.p(kw!{class:"error"}).set_text("^view.biometrics.error");
    let mut node22 = node4.nav(kw!{});
    node22.a(kw!{href:"./index"}).set_text("All examples");
    node22.a(kw!{href:"https://gallery-py.gramlot.dev/"}).set_text("Official gallery");
    root
}

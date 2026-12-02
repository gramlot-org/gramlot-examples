use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"deviceAttach", _init:true, notificationId:1, notificationTitle:"Gramlot PoC", notificationBody:"This notification comes from Data. Tap to return to the example.", notificationDelay:5});
    root.dataController(kw!{func:"deviceOpenShortcut", request:"^gramlot.device.shortcuts.request"});
    root.dataController(kw!{func:"deviceLifecycleEvent", sequence:"^gramlot.device.lifecycle.sequence", event:"=gramlot.device.lifecycle.event"});
    let mut node4 = root.main(kw!{class:"device-page"});
    node4.p(kw!{class:"eyebrow"}).set_text("GRAMLOT / MOBILE APPLICATION");
    node4.h1(kw!{}).set_text("Haptic feedback");
    let mut node7 = node4.nav(kw!{});
    node7.a(kw!{href:"./index"}).set_text("All examples");
    let mut node9 = node4.section(kw!{class:"device-card"});
    node9.h2(kw!{}).set_text("Haptic feedback");
    node9.dataFormula(kw!{func:"devicePending", status:"^gramlot.device.haptics?status", result_path:"view.haptics.pending"});
    node9.button(kw!{action:"deviceImpact", intensity:"light", disabled:"^view.haptics.pending"}).set_text("Light");
    node9.button(kw!{action:"deviceImpact", intensity:"medium", disabled:"^view.haptics.pending"}).set_text("Medium");
    node9.button(kw!{action:"deviceImpact", intensity:"heavy", disabled:"^view.haptics.pending"}).set_text("Heavy");
    node9.button(kw!{action:"deviceVibrate", disabled:"^view.haptics.pending"}).set_text("Vibrate for 600 ms");
    let mut node16 = node9.div(kw!{class:"device-state"});
    node16.strong(kw!{}).set_text("Status: ");
    node16.span(kw!{}).set_text("^gramlot.device.haptics?status");
    node16.dataFormula(kw!{func:"deviceError", error:"^gramlot.device.haptics?error", result_path:"view.haptics.error"});
    node16.p(kw!{class:"error"}).set_text("^view.haptics.error");
    let mut node21 = node9.dl(kw!{});
    node21.dt(kw!{}).set_text("style");
    node21.dd(kw!{}).set_text("^gramlot.device.haptics.style");
    node21.dt(kw!{}).set_text("duration");
    node21.dd(kw!{}).set_text("^gramlot.device.haptics.duration");
    node21.dt(kw!{}).set_text("acknowledged");
    node21.dd(kw!{}).set_text("^gramlot.device.haptics.acknowledged");
    node9.p(kw!{class:"note"}).set_text("Success confirms the native call. A device without haptic support may produce no physical feedback.");
    let mut node29 = node4.nav(kw!{});
    node29.a(kw!{href:"./index"}).set_text("All examples");
    node29.a(kw!{href:"https://gallery-py.gramlot.dev/"}).set_text("Official gallery");
    root
}

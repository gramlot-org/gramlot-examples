use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"deviceAttach", _init:true, notificationId:1, notificationTitle:"Gramlot PoC", notificationBody:"This notification comes from Data. Tap to return to the example.", notificationDelay:5});
    root.dataController(kw!{func:"deviceOpenShortcut", request:"^gramlot.device.shortcuts.request"});
    root.dataController(kw!{func:"deviceLifecycleEvent", sequence:"^gramlot.device.lifecycle.sequence", event:"=gramlot.device.lifecycle.event"});
    let mut node4 = root.main(kw!{class:"device-page"});
    node4.p(kw!{class:"eyebrow"}).set_text("GRAMLOT / MOBILE APPLICATION");
    node4.h1(kw!{}).set_text("Clipboard");
    let mut node7 = node4.nav(kw!{});
    node7.a(kw!{href:"./index"}).set_text("All examples");
    let mut node9 = node4.section(kw!{class:"device-card"});
    node9.h2(kw!{}).set_text("Clipboard: copy and paste");
    node9.p(kw!{}).set_text("Edit the text and tap Copy. Paste it into another app, or copy from another app and tap Paste here.");
    node9.textBoxArea(kw!{value:"^gramlot.device.clipboard?text", live:true, lbl:"Text to copy", rows:3});
    node9.dataFormula(kw!{func:"devicePending", status:"^gramlot.device.clipboard?status", result_path:"view.clipboard.pending"});
    node9.button(kw!{action:"deviceCopyText", disabled:"^view.clipboard.pending"}).set_text("Copy text");
    node9.button(kw!{action:"devicePasteText", disabled:"^view.clipboard.pending"}).set_text("Paste text");
    let mut node16 = node9.div(kw!{class:"device-state"});
    node16.strong(kw!{}).set_text("Status: ");
    node16.span(kw!{}).set_text("^gramlot.device.clipboard?status");
    node16.dataFormula(kw!{func:"deviceError", error:"^gramlot.device.clipboard?error", result_path:"view.clipboard.error"});
    node16.p(kw!{class:"error"}).set_text("^view.clipboard.error");
    node9.p(kw!{}).set_text("Operation:");
    node9.span(kw!{}).set_text("^gramlot.device.clipboard?operation");
    node9.textBoxArea(kw!{value:"^gramlot.device.clipboard.text", readonly:true, lbl:"Result in Data", rows:3});
    node9.p(kw!{class:"note"}).set_text("Paste reads the clipboard only when requested. iOS may ask for permission. This example accepts plain text; the content stays on the page and is not sent to the server.");
    let mut node25 = node4.nav(kw!{});
    node25.a(kw!{href:"./index"}).set_text("All examples");
    node25.a(kw!{href:"https://gallery-py.gramlot.dev/"}).set_text("Official gallery");
    root
}

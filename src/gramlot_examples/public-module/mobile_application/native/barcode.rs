use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"deviceAttach", _init:true, notificationId:1, notificationTitle:"Gramlot PoC", notificationBody:"This notification comes from Data. Tap to return to the example.", notificationDelay:5});
    root.dataController(kw!{func:"deviceOpenShortcut", request:"^gramlot.device.shortcuts.request"});
    root.dataController(kw!{func:"deviceLifecycleEvent", sequence:"^gramlot.device.lifecycle.sequence", event:"=gramlot.device.lifecycle.event"});
    let mut node4 = root.main(kw!{class:"device-page"});
    node4.p(kw!{class:"eyebrow"}).set_text("GRAMLOT / MOBILE APPLICATION");
    node4.h1(kw!{}).set_text("QR codes and barcodes");
    let mut node7 = node4.nav(kw!{});
    node7.a(kw!{href:"./index"}).set_text("All examples");
    let mut node9 = node4.section(kw!{class:"device-card"});
    node9.h2(kw!{}).set_text("QR codes and barcodes");
    node9.p(kw!{}).set_text("Tap Scan and point at the test QR code on the Mac or a barcode. Text and format are written to Data.");
    node9.dataFormula(kw!{func:"devicePending", status:"^gramlot.device.barcode?status", result_path:"view.barcode.pending"});
    node9.button(kw!{action:"deviceScanBarcode", disabled:"^view.barcode.pending"}).set_text("Scan code");
    let mut node14 = node9.dl(kw!{});
    node14.dt(kw!{}).set_text("text");
    node14.dd(kw!{}).set_text("^gramlot.device.barcode.text");
    node14.dt(kw!{}).set_text("format");
    node14.dd(kw!{}).set_text("^gramlot.device.barcode.format");
    let mut node19 = node9.div(kw!{class:"device-state"});
    node19.strong(kw!{}).set_text("Status: ");
    node19.span(kw!{}).set_text("^gramlot.device.barcode?status");
    node19.dataFormula(kw!{func:"deviceError", error:"^gramlot.device.barcode?error", result_path:"view.barcode.error"});
    node19.p(kw!{class:"error"}).set_text("^view.barcode.error");
    node9.img(kw!{src:"./barcode-test.png", alt:"Test QR: GRAMLOT-POC-QR-001", width:240, height:240});
    node9.p(kw!{class:"note"}).set_text("Test QR: GRAMLOT-POC-QR-001. Scanned content stays on the device.");
    let mut node26 = node4.nav(kw!{});
    node26.a(kw!{href:"./index"}).set_text("All examples");
    node26.a(kw!{href:"https://gallery-py.gramlot.dev/"}).set_text("Official gallery");
    root
}

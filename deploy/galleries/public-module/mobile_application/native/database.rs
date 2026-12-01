use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"databaseAttach", _init:true});
    let mut node2 = root.main(kw!{class:"device-page"});
    node2.h1(kw!{}).set_text("SQLite and persistent notes");
    let mut node4 = node2.nav(kw!{});
    node4.a(kw!{href:"./index"}).set_text("All examples");
    let mut node6 = node2.section(kw!{class:"device-card"});
    node6.p(kw!{}).set_text("Create the database on this device, save a note, then fully close and reopen Gramlot. Open this page and load the notes again.");
    node6.dataSetter(kw!{destination_path:"view.database.text", value:"GRAMLOT-SQLITE-001"});
    node6.dataSetter(kw!{destination_path:"view.database.busy", value:false});
    node6.dataSetter(kw!{destination_path:"view.database.ready", value:false});
    node6.dataFormula(kw!{func:"databaseDisabled", _init:true, busy:"^view.database.busy", ready:"^view.database.ready", result_path:"view.database.disabled"});
    node6.textbox(kw!{value:"^view.database.text", lbl:"Note", live:true});
    node6.button(kw!{action:"databaseOpen", disabled:"^view.database.busy"}).set_text("Open database");
    node6.button(kw!{action:"databaseSave", disabled:"^view.database.disabled"}).set_text("Save note");
    node6.button(kw!{action:"databaseLoad", disabled:"^view.database.disabled"}).set_text("Load notes");
    node6.p(kw!{}).set_text("Database status:");
    node6.span(kw!{}).set_text("^gramlot.device.database?status");
    node6.p(kw!{}).set_text("Notes loaded from SQLite:");
    node6.pre(kw!{}).set_text("^view.database.notes");
    node6.p(kw!{}).set_text("^view.database.error");
    node6.p(kw!{class:"note"}).set_text("Native SQLite, without SQLCipher. Notes stay in the app; no upload or browser storage is used. Uninstalling the app removes its local data.");
    root
}

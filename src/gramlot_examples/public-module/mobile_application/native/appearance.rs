use gramlot_rust_server::{kw,recipe::{El,Pane}};
pub fn main()->Vec<El> {
    let mut root=Vec::new();
    root.dataController(kw!{func:"deviceAttach", _init:true, notificationId:1, notificationTitle:"Gramlot PoC", notificationBody:"This notification comes from Data. Tap to return to the example.", notificationDelay:5});
    root.dataController(kw!{func:"deviceOpenShortcut", request:"^gramlot.device.shortcuts.request"});
    root.dataController(kw!{func:"deviceLifecycleEvent", sequence:"^gramlot.device.lifecycle.sequence", event:"=gramlot.device.lifecycle.event"});
    let mut node4 = root.main(kw!{class:"device-page"});
    node4.p(kw!{class:"eyebrow"}).set_text("GRAMLOT / MOBILE APPLICATION");
    node4.h1(kw!{}).set_text("Appearance and controls");
    let mut node7 = node4.nav(kw!{});
    node7.a(kw!{href:"./index"}).set_text("All examples");
    node4.p(kw!{class:"note"}).set_text("Mela theme · follows the system light or dark appearance.");
    let mut node10 = node4.section(kw!{class:"device-card"});
    node10.h2(kw!{}).set_text("Your profile");
    node10.dataSetter(kw!{destination_path:"view.appearance.name", value:"Julia"});
    node10.dataSetter(kw!{destination_path:"view.appearance.volume", value:65});
    node10.textbox(kw!{value:"^view.appearance.name", lbl:"Name", live:true});
    node10.textbox(kw!{value:"^view.appearance.email", lbl:"Email", placeholder:"name@example.com"});
    node10.textbox(kw!{value:"Trial version", lbl:"Status", readonly:true});
    node10.horizontalSlider(kw!{value:"^view.appearance.volume", min:0, max:100, live:true, lbl:"Volume"});
    node10.p(kw!{mask:"Hello {}", class:"muted"}).set_text("^view.appearance.name");
    let mut node19 = node10.div(kw!{class:"actions"});
    node19.button(kw!{action:"appearanceConfirm"}).set_text("Continue");
    node19.button(kw!{class:"button--secondary"}).set_text("Secondary");
    node19.button(kw!{disabled:true}).set_text("Unavailable");
    node10.p(kw!{aria_live:"polite"}).set_text("^view.appearance.message");
    let mut node24 = node4.section(kw!{class:"device-card"});
    node24.h2(kw!{}).set_text("Preferences");
    node24.checkbox(kw!{value:"^view.appearance.enabled", lbl:"Enable updates"});
    node24.textBoxArea(kw!{value:"^view.appearance.notes", lbl:"Notes", rows:3, placeholder:"Write a note…"});
    node24.button(kw!{class:"button--quiet", action:"appearanceReset"}).set_text("Reset text");
    node24.p(kw!{class:"note"}).set_text("Changes stay in the page Data Bags. This example demonstrates controls; it does not save native preferences.");
    let mut node30 = node4.nav(kw!{});
    node30.a(kw!{href:"./index"}).set_text("All examples");
    node30.a(kw!{href:"https://gallery-py.gramlot.dev/"}).set_text("Official gallery");
    root
}

use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "buttons" });
    let mut nested = pane.section(kw! { class: "card stack" });
    nested
        .h2(kw! {})
        .set_text("A controller nested in the button");
    let mut button = nested.button(kw! { id: "press" });
    button.set_text("Press me, also with Shift or Alt");
    button.dataController(kw! {
        script: "this.SET('.clicks', button_counter); this.SET('.keys', [button_shift && 'Shift', button_ctrl && 'Ctrl', button_alt && 'Alt', button_meta && 'Meta'].filter(Boolean).join('+') || 'none')",
    });
    let mut facts = nested.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for (label, key) in [("button_counter", "clicks"), ("Modifier keys", "keys")] {
        facts.div(kw! { lbl: label, id: key }).set_text(format!("^.{}", key));
    }
    let mut fired = pane.section(kw! { class: "card stack" });
    fired.h2(kw! {}).set_text("fire and fire_<name>");
    fired
        .button(kw! { fire: ".saved", id: "save" })
        .set_text("Save (fire)");
    fired.p(kw! { id: "saved-with" }).set_text("^.saved_with");
    fired
        .button(kw! { fire_save: ".command", fire_close: ".command", id: "save-close" })
        .set_text("Save and close (fire_save, fire_close)");
    fired.p(kw! { id: "log" }).set_text("^.log");
    pane.dataController(
        kw! { script: "this.SET('.saved_with', 'fired with ' + saved)", saved: "^.saved" },
    );
    pane.dataController(kw! {
        script: "this.SET('.log', (log ? log + ', ' : '') + command)",
        command: "^.command", log: "=.log",
    });
    page
}

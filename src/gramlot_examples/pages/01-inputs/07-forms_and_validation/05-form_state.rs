use gramlot_rust_server::{bag::DataValue, Endpoint};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { class: "example-page stack", max_width: "48rem" });
    let mut profile = page_main.groupBox(kw! {
        lbl: "Profile", form: true, datapath: "record",
        selfsubscribe_formStatus: "this.SET('ui.status',p_0.status); this.SET('ui.canSave',p_0.canSave);",
    });
    let mut formlet = profile.formlet(
        kw! { columns: 2, col_min_width: "16rem", lbl_position: "TL", box_c_width: "100%" },
    );
    formlet.textbox(kw! { id: "form-name", value: "^.name", lbl: "Name", validate_notnull: true });
    formlet.numberTextBox(kw! {
        id: "form-amount", value: "^.amount", lbl: "Amount (zero or more)",
        validate_min: 0,
    });
    formlet
        .dateTextBox(kw! { id: "form-date", value: "^.date", lbl: "Date", validate_notnull: true });
    formlet.textbox(kw! {
        id: "form-code", value: "^.code", lbl: "Code (remote check)",
        validate_remote: "check_code", validate_timeout: 3000,
    });
    let mut actions = profile.menu(kw! { presentation: "bar", aria_label: "Profile actions" });
    actions.menuline(kw! { group: true }).span(kw! {
        id: "form-status", role: "status", font_weight: "600",
        color: "^ui.status:=({ok:'var(--gramlot-success,#247044)',changed:'var(--gramlot-warning,#805600)',error:'var(--gramlot-error,#b3261e)',pending:'var(--gramlot-text-secondary)'}[{}])",
    }).set_text("^ui.status");
    actions.menuline(kw! { caption: "Save locally", id: "form-save", disabled: "^ui.canSave:=!{}",
        action: "if(this.formState.accept()){this.SET('ui.notice','Local snapshot accepted. No server write.');}" });
    actions.menuline(kw! { caption: "Restore", id: "form-restore",
        action: "this.formState.restore(); this.SET('ui.notice','Restored the accepted snapshot.');" });
    page_main
        .p(kw! { color: "var(--gramlot-text-secondary)" })
        .set_text("^ui.notice");
    let mut panel = page_main.groupBox(kw! { lbl: "Current Data", datapath: "record" });
    let mut facts = panel.formlet(kw! { columns: 2, col_min_width: "14rem", lbl_position: "L" });
    facts.div(kw! { lbl: "Name" }).set_text("^.name");
    facts.div(kw! { lbl: "Amount" }).set_text("^.amount");
    facts.div(kw! { lbl: "Date", format: "short", dtype: "D" }).set_text("^.date");
    facts.div(kw! { lbl: "Code" }).set_text("^.code");
    page
}

fn check_code(
    _state: &gramlot_rust_server::PageState,
    params: &Value,
) -> Result<DataValue, String> {
    let value = params["value"].as_str().ok_or("Expected text")?;
    std::thread::sleep(std::time::Duration::from_millis(400));
    Ok(if value == "taken" {
        json!({"errorcode":"reserved","message":"This code is reserved."})
    } else {
        json!({"value":value})
    }
    .into())
}
pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("check_code", check_code)];

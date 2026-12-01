use gramlot_rust_server::{bag::DataValue, Endpoint};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { class: "example-page stack" });
    let mut validation_group = page_main.groupBox(kw! {
        id: "validation-group", datapath: "profile", copy: true,
        lbl: "Profile · field validations", max_width: "64rem",
    });
    let mut validation_fields = validation_group.div(kw! {
        id: "validation-fields", class: "grid",
        grid_template_columns: "repeat(auto-fit, minmax(min(100%, 24rem), 1fr))",
    });
    let mut required = validation_fields.groupBox(kw! { lbl: "Required and ranges" });
    let mut formlet = required.formlet(kw! { lbl_position: "TL", box_c_width: "100%" });
    formlet.textbox(kw! {
        id: "full-name", value: "^.full_name", lbl: "Name (2–30)",
        validate_notnull: true, validate_len: "2:30",
        validate_notnull_error: "Please enter a name.",
        validate_len_error: "Use 2–30 characters.",
    });
    formlet.numberTextBox(kw! {
        id: "quantity", value: "^.quantity", lbl: "Quantity: 0–10", validate_min: 0,
        validate_max: 10,
    });
    formlet.dateTextBox(kw! {
        id: "appointment", value: "^.appointment", lbl: "Appointment", format: "short",
        validate_notnull: true,
        validate_notnull_error: "Choose a date or type a date expression.",
    });
    formlet.filteringSelect(kw! {
        id: "delivery", value: "^.delivery", lbl: "Delivery",
        values: "standard:Standard,express:Express,pickup:Pick up",
        validate_notnull: true, validate_notnull_error: "Choose a delivery option.",
    });
    formlet.textBoxArea(kw! {
        id: "notes", value: "^.notes", lbl: "Notes (max 40)", rows: 2,
        validate_len: ":40", validate_len_error: "Use at most 40 characters.",
    });
    let mut conditional = validation_fields.groupBox(kw! { lbl: "Warnings and conditions" });
    let mut formlet_2 = conditional.formlet(kw! { lbl_position: "TL", box_c_width: "100%" });
    formlet_2.checkbox(kw! {
        default: false, id: "strict", value: "^.strict", lbl: "Email",
        label: "Make the warning blocking",
    });
    formlet_2.textbox(kw! {
        id: "email", value: "^.email", lbl: "Email format", validate_email: true,
        validate_email_iswarning: "^.strict:=!{}",
    });
    formlet_2.checkbox(kw! {
        default: false, value: "^.check_length", lbl: "Length",
        label: "Require at least four characters",
    });
    formlet_2.textbox(kw! {
        id: "conditional", value: "^.conditional", lbl: "Conditional length",
        validate_len: "4:", validate_len_if: "enabled",
        validate_enabled: "^.check_length",
    });
    let mut normalized = validation_fields.groupBox(kw! { lbl: "Normalization" });
    let mut formlet_3 = normalized.formlet(kw! { lbl_position: "TL", box_c_width: "100%" });
    formlet_3.textbox(kw! {
        id: "code", value: "^.code", lbl: "Code (2–6 letters)", validate_case: "upper",
        validate_regex: "(?:^[A-Z]{2,6}$)", validate_regex_error: "Use 2–6 letters.",
    });
    formlet_3.textbox(kw! {
        id: "fallback", value: "^.fallback", lbl: "Empty becomes Guest",
        validate_empty: "Guest",
    });
    let mut callbacks = validation_fields.groupBox(kw! { lbl: "Callbacks and remote" });
    let mut formlet_4 = callbacks.formlet(kw! { lbl_position: "TL", box_c_width: "100%" });
    formlet_4.textbox(kw! {
        id: "nickname", value: "^.nickname", lbl: "Nickname",
        validate_call: "checkNickname", validate_onAccept: "accepted",
        validate_onReject: "rejected",
    });
    formlet_4.textbox(kw! {
        id: "remote-name", value: "^.remote_name", lbl: "Remote name",
        validate_remote: "check_name", validate_timeout: 5000,
    });
    let mut accepted_values = page_main.details(kw! { max_width: "36rem", open: true });
    accepted_values
        .summary(kw! {})
        .set_text("Accepted Data · invalid drafts do not overwrite these values");
    let mut dl = accepted_values.formlet(kw! { columns: 2, col_min_width: "12rem" });
    dl.div(kw! { lbl: "Name" }).set_text("^profile.full_name");
    dl.div(kw! { lbl: "Code", id: "code-result" }).set_text("^profile.code");
    dl.div(kw! { lbl: "Quantity" }).set_text("^profile.quantity");
    dl.div(kw! { lbl: "Email", id: "email-result" }).set_text("^profile.email");
    dl.div(kw! { lbl: "Notes" }).set_text("^profile.notes");
    dl.div(kw! { lbl: "Delivery code" }).set_text("^profile.delivery");
    dl.div(kw! { lbl: "Remote name", id: "remote-result" })
        .set_text("^profile.remote_name");
    dl.div(kw! { lbl: "Appointment", format: "short" })
        .set_text("^profile.appointment");
    accepted_values
        .p(kw! { id: "validation-status" })
        .set_text("^profile.validation_status");
    page
}

fn check_name(
    _state: &gramlot_rust_server::PageState,
    params: &Value,
) -> Result<DataValue, String> {
    let value = params["value"].as_str().ok_or("Expected text")?;

    Ok(if value.to_lowercase() == "taken" {
        json!({"errorcode":"reserved","message":"That name is reserved."})
    } else {
        json!({"value":value.to_uppercase()})
    }
    .into())
}
pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("check_name", check_name)];

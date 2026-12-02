use gramlot_rust_server::{bag::DataValue, Endpoint};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { padding: "20px", max_width: "1120px", margin: "0 auto" });
    let mut editing = page_main.div(kw! {
        form: true, datapath: "sample", node_label: "editing",
        selfsubscribe_formStatus: "this.SET('ui.status',p_0.status); this.SET('ui.canSave',p_0.canSave);",
    });
    let mut div = editing.div(kw! {
        display: "flex", gap: "12px", align_items: "center", flex_wrap: "wrap",
        padding: "10px 12px", background: "var(--gramlot-surface-subtle)",
        border_radius: "8px", margin_bottom: "12px",
    });
    div.span(kw! { color: "var(--gramlot-text-secondary)" })
        .set_text("Session");
    div.span(kw! {
        id: "editing-status", role: "status", font_weight: "600",
        color: "^ui.status:=({ok:'var(--gramlot-success,#247044)',changed:'var(--gramlot-warning,#805600)',error:'var(--gramlot-error,#b3261e)',pending:'var(--gramlot-text-secondary)'}[{}])",
    }).set_text("^ui.status");
    div.div(kw! { flex: 1 });
    div.editingStatus(kw! { id: "editing-reports" });
    div.button(kw! {
        id: "editing-accept", disabled: "^ui.canSave:=!{}", action: "validateAndAccept",
    })
    .set_text("Accept locally");
    div.button(kw! {
        id: "editing-unopened",
        action: "this.SET('.rows.r800.quantity',-1); this.SET('ui.notice','Row 801 has a negative quantity. Accept locally checks it without opening an editor.');",
    }).set_text("Test unopened cell");
    div.button(kw! {
        id: "editing-restore",
        action: "this.formState.restore(); this.SET('ui.notice','Restored the accepted snapshot, including all grid rows.');",
    }).set_text("Restore");
    editing.textbox(kw! {
        value: "^.title", id: "editing-title", lbl: "Batch name · shared form field",
        validate_notnull: true, width: "280px", margin_bottom: "12px",
    });
    let mut frame_grid = editing.frameGrid(kw! {
        storepath: ".rows", rowMode: "values", searchOn: true, height: "390px",
        grid_id: "grid-editing-demo", grid_rowHeaders: true, grid_rowResize: true,
    });
    let mut grid = frame_grid.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "code", name: "Code", width: "95px" });
    columns.column(kw! {
        field: "description", name: "Description · required", width: "240px",
        edit: json!({"validate_notnull":true}),
    });
    columns.column(kw! {
        field: "quantity", name: "Quantity · ≥ 0", dtype: "L", width: "130px",
        edit: json!({"validate_min":0}),
    });
    columns.column(kw! {
        field: "reference", name: "Reference · async check", width: "180px",
        edit: json!({"validate_remote":"check_reference","validate_timeout":5000}),
    });
    columns.column(kw! {
        field: "notes", name: "Notes", width: "320px", white_space: "pre-wrap",
        max_height: "96px", edit: json!({"tag":"textBoxArea"}),
    });
    editing
        .p(kw! {
            id: "editing-notice", color: "var(--gramlot-text-secondary)",
            min_height: "1.4em",
        })
        .set_text("^ui.notice");
    page
}

fn check_reference(
    _state: &gramlot_rust_server::PageState,
    params: &Value,
) -> Result<DataValue, String> {
    let value = params["value"].as_str().ok_or("Expected text")?;
    let reserved = value.trim().eq_ignore_ascii_case("taken");
    if reserved {
        std::thread::sleep(std::time::Duration::from_millis(1500));
    }
    Ok(if reserved { json!({"errorcode":"reserved","message":"This reference is reserved. Use available instead."}) } else { json!({"value":value}) }.into())
}
pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("check_reference", check_reference)];

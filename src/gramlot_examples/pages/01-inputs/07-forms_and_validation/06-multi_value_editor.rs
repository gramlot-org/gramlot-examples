use gramlot_rust_server::{
    bag::{Bag, BagNode},
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! {
        datapath: "counter", class: "example-page stack", max_width: "54rem",
    });
    main_content.dataSetter(kw! {
        destination_path: ".props", value: Value::Null,
        caption: "Add a book", variant: "primary", disabled: false,
    });
    let score = Bag::from([
        BagNode::new("title", json!("Books read")),
        BagNode::new("count", json!(12)),
        BagNode::new("accent", json!("#39866d")),
    ]);
    main_content.dataSetter(kw! { destination_path: ".score", value: score });

    let mut preview = main_content.section(kw! {
        class: "card", display: "flex", flex_wrap: "wrap", gap: "1rem",
        justify_content: "space-between", align_items: "center",
    });
    let mut summary = preview.div(kw! {
        display: "flex", gap: "1rem", align_items: "center", min_width: 0,
    });
    summary.div(kw! {
        width: ".45rem", height: "3rem", border_radius: "1rem", flex_shrink: 0,
        background_color: "^.score.accent", aria_hidden: "true",
    });
    let mut text = summary.div(kw! { min_width: 0, overflow_wrap: "anywhere" });
    text.div(kw! { color: "var(--gramlot-text-secondary)" })
        .set_text("^.score.title");
    text.strong(kw! { id: "score-count", font_size: "2rem", aria_live: "polite" })
        .set_text("^.score.count");
    preview
        .button(kw! {
            id: "add-item", variant: "^.props?variant", disabled: "^.props?disabled",
            action: "this.SET('.score.count', this.GET('.score.count') + 1)",
        })
        .set_text("^.props?caption");

    let mut editors = main_content.div(kw! {
        class: "grid", align_items: "start",
        grid_template_columns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
    });
    button_editor(&mut editors.section(kw! { class: "card stack", min_width: 0 }));
    score_editor(&mut editors.section(kw! { class: "card stack", min_width: 0 }));
    main_content.p(kw! { color: "var(--gramlot-text-secondary)" }).set_text(
        "Remove Disabled with ×. Choose disabled from the suggestions and press + to restore it.",
    );
    page
}

fn button_editor(pane: &mut impl Pane) {
    pane.h3(kw! {}).set_text("Button attributes");
    let fields = Bag::from([
        BagNode::new("caption", Value::Null)
            .attr("label", "Caption")
            .attr("dtype", "T"),
        BagNode::new("variant", Value::Null)
            .attr("label", "Variant")
            .attr("dtype", "T")
            .attr("widget", "filteringSelect")
            .attr(
                "values",
                "standard:Standard,primary:Primary,secondary:Secondary,quiet:Quiet",
            ),
        BagNode::new("disabled", Value::Null)
            .attr("label", "Disabled")
            .attr("dtype", "B"),
    ]);
    pane.dataSetter(kw! { destination_path: ".buttonFields", value: fields });
    pane.multiValueEditor(
        kw! { storepath: ".props", rowMode: "attributes", fields: "^.buttonFields" },
    );
}

fn score_editor(pane: &mut impl Pane) {
    pane.h3(kw! {}).set_text("Counter values");
    let fields = Bag::from([
        BagNode::new("title", Value::Null)
            .attr("label", "Title")
            .attr("dtype", "T"),
        BagNode::new("count", Value::Null)
            .attr("label", "Count")
            .attr("dtype", "L"),
        BagNode::new("accent", Value::Null)
            .attr("label", "Accent")
            .attr("dtype", "T")
            .attr("widget", "colorpicker"),
    ]);
    pane.dataSetter(kw! { destination_path: ".scoreFields", value: fields });
    pane.multiValueEditor(kw! { storepath: ".score", rowMode: "values", fields: "^.scoreFields" });
}

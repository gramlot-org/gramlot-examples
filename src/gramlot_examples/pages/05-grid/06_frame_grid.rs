use gramlot_rust_server::{
    kw,
    recipe::{Child, El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut content = page.main(kw! { padding: "12px", height: "100%", min_height: 0 });
    let mut frame = content.frameGrid(kw! {
        id: "orders-frame", datapath: "orders", storepath: ".rows", rowMode: "attributes",
        searchOn: true, rowHeaders: true, rowResize: true, selfDragRows: true,
        height: "calc(100vh - 24px)", border: "1px solid var(--gramlot-border)",
        border_radius: "var(--gramlot-radius-sm)", frame_overflow: "hidden",
        grid_id: "orders-grid", grid_selfsubscribe_updateFirst: "updateFirst",
        grid_selfsubscribe_removeLast: "removeLast",
    });
    columns(frame.grid().r#struct(kw! {}));
    commands(frame.top());
    status(frame.bottom());
    page
}

fn columns(mut columns: Child<'_>) {
    columns.column(kw! { field: "description", name: "Description", width: "240px" });

    let mut details = columns.colgroup(kw! {
        code: "details", name: "Order details", background: "var(--gramlot-action)",
        color: "var(--gramlot-surface)",
    });
    details.column(kw! { field: "quantity", name: "Qty", dtype: "L", width: "52px" });
    details.column(
        kw! { field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "94px" },
    );
    details.column(kw! { field: "product", name: "Product", width: "84px" });
    details
        .column(kw! { field: "total", name: "Total", dtype: "N", format: "0.00", width: "92px" });
    details.column(
        kw! { field: "netTotal", name: "Net total", dtype: "N", format: "0.00", width: "92px" },
    );

    let mut delivery = columns.colgroup(kw! {
        code: "delivery", name: "Delivery", background: "var(--gramlot-success)",
        color: "var(--gramlot-success-background)",
    });
    delivery.column(
        kw! { field: "notes", name: "Delivery notes", width: "320px", white_space: "pre-wrap" },
    );
    delivery.column(kw! { field: "language", name: "Lang.", width: "54px", align: "center" });
    delivery.column(kw! { field: "method", name: "Delivery", width: "154px" });

    let mut alternatives = columns.colgroup(kw! {
        code: "alternatives", name: "Alternatives", background: "var(--gramlot-warning)",
        color: "var(--gramlot-warning-background)",
    });
    alternatives.column(kw! { field: "alternative", name: "Alternative", width: "140px" });
    alternatives.column(kw! { field: "contact", name: "Contact", width: "120px" });
}

fn commands(mut top: Child<'_>) {
    let mut bar = top.menu(kw! {
        presentation: "bar", aria_label: "Order commands", padding: "4px 8px",
        labelPosition: "tooltip", icon_size: 20.0, background: "var(--gramlot-surface-subtle)",
    });
    let mut title = bar.menuline(kw! { group: true, gap: "10px" });
    let mut icon = title.svg(kw! {
        viewBox: "0 0 24 24", width: 22, height: 22, fill: "none",
        stroke: "currentColor", stroke_width: "1.6", aria_hidden: "true",
    });
    icon.path(
        kw! { d: "M12 3 3 7.5v9L12 21l9-4.5v-9L12 3ZM3 7.5l9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" },
    );
    title
        .strong(kw! { font_size: "1.08em" })
        .set_text("Studio orders");
    bar.spacer(kw! { flex: 1.0 });
    let mut actions = bar.menuline(kw! { group: true, priority: 20 });
    actions.menuline(kw! { id: "orders-update", command: "gridExample:updateFirst" });
    actions.menuline(kw! { id: "orders-remove", command: "gridExample:removeLast" });
}

fn status(mut bottom: Child<'_>) {
    bottom.dataFormula(kw! {
        result_path: ".count", formula: "rows.getNodes().length", rows: "^.rows", _onBuilt: true,
    });
    let mut bar =
        bottom.menu(kw! { presentation: "bar", aria_label: "Order status", padding: "4px 8px" });
    let mut count = bar.menuline(kw! { group: true });
    count.span(kw! { id: "orders-count" }).set_text("^.count");
    count.span(kw! {}).set_text("rows · Read only");
    bar.spacer(kw! { flex: 1.0 });
    bar.menuline(kw! { group: true, priority: 10 })
        .span(kw! { id: "orders-status" })
        .set_text("^.status");
}

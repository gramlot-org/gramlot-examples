use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { class: "example-page stack", datapath: "tabsDemo" });
    page_main.dataController(kw! {
        script: "this.SET('.events', history + topic + ': ' + JSON.stringify(_subscription_kwargs) + '\\n');",
        history: "=.events", topic: "hiding", subscribe_editor_hiding: true,
    });
    page_main.dataController(kw! {
        script: "this.SET('.events', history + topic + ': ' + JSON.stringify(_subscription_kwargs) + '\\n');",
        history: "=.events", topic: "showing", subscribe_editor_showing: true,
    });
    page_main.dataController(kw! {
        script: "this.SET('.events', history + topic + ': ' + JSON.stringify(_subscription_kwargs) + '\\n');",
        history: "=.events", topic: "selected", subscribe_editor_selected: true,
    });
    page_main.dataController(kw! {
        script: "this.SET('.events', history + topic + ': ' + JSON.stringify(_subscription_kwargs) + '\\n');",
        history: "=.events", topic: "closing", subscribe_editor_closing: true,
    });
    page_main.dataController(kw! {
        script: "this.SET('.events', history + topic + ': ' + JSON.stringify(_subscription_kwargs) + '\\n');",
        history: "=.events", topic: "closed", subscribe_editor_closed: true,
    });
    page_main.dataController(
        kw! { script: "this.SET('.closed', pageName)", subscribe_editor_closed: true },
    );
    let mut options = page_main.details(kw! {});
    options
        .summary(kw! {})
        .set_text("Options · presentation, badges and closing");
    let mut formlet = options.formlet(kw! { col_min_width: "14rem", max_width: "36rem" });
    for (default, id, value, lbl, values) in [
        (
            "customer",
            "tabs-choice",
            "^.page",
            "Selected page",
            "customer:Customer,notes:Notes,layout:Nested border",
        ),
        (
            "tabs",
            "tabs-mode",
            "^.mode",
            "Presentation",
            "tabs:Tabs,underline:Underline",
        ),
        (
            "top",
            "tabs-position",
            "^.position",
            "Tab position",
            "top:Top,bottom:Bottom,left:Left,right:Right",
        ),
        (
            "start",
            "tabs-align",
            "^.align",
            "Alignment along the strip",
            "start:Start,center:Center,end:End",
        ),
    ] {
        formlet.filteringSelect(
            kw! { default: default, id: id, value: value, lbl: lbl, values: values },
        );
    }
    formlet.horizontalSlider(kw! {
        id: "tabs-unread", value: "^.unread", lbl: "Unread messages", min: 0.0,
        max: 12.0, step: 1.0, live: true, width: "14rem", max_width: "100%",
    });
    formlet.filteringSelect(kw! {
        default: "crimson", id: "tabs-badge-color", value: "^.badgeColor",
        lbl: "Badge color", values: "crimson:Crimson,seagreen:Green,royalblue:Blue",
    });
    formlet.filteringSelect(kw! {
        default: "document", id: "tabs-icon", value: "^.notesIcon", lbl: "Notes icon",
        values: "document:Document,info:Info,bookmark:Bookmark",
    });
    formlet.checkbox(kw! {
        default: false, id: "tabs-lock", value: "^.locked",
        label: "Prevent closing Notes", mode: "switch",
    });
    page_main
        .p(kw! { id: "tabs-index", mask: "Selected index: {}" })
        .set_text("^.index");
    let mut tabs_demo = page_main.tabContainer(kw! {
        default_selected: 0, id: "tabs-demo", nodeId: "editor", selectedPage: "^.page",
        selected: "^.index", tabMode: "^.mode", tabPosition: "^.position",
        tabAlign: "^.align", height: "240px", max_width: "44rem",
        border: "1px solid var(--gramlot-border-control, #aaa)", rounded: 6,
    });
    let mut customer_panel = tabs_demo.contentPane(kw! {
        id: "customer-panel", pageName: "customer", title: "Customer", icon: "user",
        padding: "12px",
    });
    customer_panel.textbox(kw! {
        id: "tabs-name", value: "^.name", lbl: "Name (2–20)", validate_len: "2:20",
        live: true, width: "15rem",
    });
    customer_panel.p(kw! { lbl: "The accepted Data value", id: "tabs-accepted" }).set_text("^.name");
    let mut content_pane = tabs_demo.contentPane(kw! {
        id: "notes-panel", pageName: "notes", title: "Notes", icon: "^.notesIcon",
        badge: "^.unread", badge_color: "^.badgeColor", closable: true,
        onClose: "return !this.GET('.locked')", padding: "12px",
    });
    content_pane.textBoxArea(kw! {
        id: "tabs-notes", value: "^.notes", lbl: "Notes", rows: 3, width: "100%",
        max_width: "24rem",
    });
    let mut nested_panel = tabs_demo.borderContainer(
        kw! { id: "tabs-border", pageName: "layout", title: "Nested border", icon: "table" },
    );
    let mut content_pane_2 = nested_panel.contentPane(kw! {
        region: "left", width: "100px", splitter: true, drawer: true,
        drawer_label: "Tools", padding: "10px",
        background: "var(--gramlot-surface-subtle, #eef1f5)",
    });
    content_pane_2.p(kw! {}).set_text("Resize me");
    let mut content_pane_3 = nested_panel.contentPane(kw! { region: "center", padding: "12px" });
    content_pane_3.textbox(kw! { value: "^.name", lbl: "Same accepted name", width: "15rem" });
    page_main
        .p(kw! { id: "tabs-closed", mask: "Last closed: {}" })
        .set_text("^.closed");
    page_main
        .p(kw! { id: "tabs-saved-notes", mask: "Saved notes: {}" })
        .set_text("^.notes");
    let mut details = page_main.details(kw! {});
    details.summary(kw! {}).set_text("Inspect container events");
    details
        .pre(kw! {
            id: "tabs-events", max_height: "12rem", overflow: "auto",
            white_space: "pre-wrap", overflow_wrap: "anywhere",
        })
        .set_text("^.events");
    let mut reference = page_main.details(kw! {});
    reference
        .summary(kw! {})
        .set_text("Compare tab styles, positions and alignment");
    reference
        .h2(kw! {})
        .set_text("See the tab variants side by side");
    let mut tab_variants = reference.section(kw! {
        id: "tab-variants", display: "grid",
        grid_template_columns: "repeat(auto-fit, minmax(min(100%, 24rem), 1fr))",
        gap: "16px", width: "100%", max_width: "72rem",
    });
    let mut variant_card = tab_variants.section(kw! { min_width: 0 });
    variant_card
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Shaped tabs · Top");
    variant_card
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"tabs\", tabPosition=\"top\", tabAlign=\"start\"");
    let mut tab_container = variant_card.tabContainer(kw! {
        id: "tabs-variant-tabs-top", tabMode: "tabs", tabPosition: "top",
        tabAlign: "start", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_4 =
        tab_container.contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_4.textbox(kw! {
        id: "variant-name-tabs-top", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_5 = tab_container.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_5.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_6 =
        tab_container.contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_6
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_6
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_2 = tab_variants.section(kw! { min_width: 0 });
    variant_card_2
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Underline · Top");
    variant_card_2
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"underline\", tabPosition=\"top\", tabAlign=\"start\"");
    let mut tab_container_2 = variant_card_2.tabContainer(kw! {
        id: "tabs-variant-underline-top", tabMode: "underline", tabPosition: "top",
        tabAlign: "start", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_7 =
        tab_container_2.contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_7.textbox(kw! {
        id: "variant-name-underline-top", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_8 = tab_container_2.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_8.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_9 = tab_container_2
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_9
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_9
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_3 = tab_variants.section(kw! { min_width: 0 });
    variant_card_3
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Shaped tabs · Bottom");
    variant_card_3
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"tabs\", tabPosition=\"bottom\", tabAlign=\"start\"");
    let mut tab_container_3 = variant_card_3.tabContainer(kw! {
        id: "tabs-variant-tabs-bottom", tabMode: "tabs", tabPosition: "bottom",
        tabAlign: "start", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_10 =
        tab_container_3.contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_10.textbox(kw! {
        id: "variant-name-tabs-bottom", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_11 = tab_container_3.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_11.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_12 = tab_container_3
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_12
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_12
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_4 = tab_variants.section(kw! { min_width: 0 });
    variant_card_4
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Underline · Bottom");
    variant_card_4
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"underline\", tabPosition=\"bottom\", tabAlign=\"start\"");
    let mut tab_container_4 = variant_card_4.tabContainer(kw! {
        id: "tabs-variant-underline-bottom", tabMode: "underline", tabPosition: "bottom",
        tabAlign: "start", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_13 =
        tab_container_4.contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_13.textbox(kw! {
        id: "variant-name-underline-bottom", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_14 = tab_container_4.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_14.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_15 = tab_container_4
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_15
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_15
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_5 = tab_variants.section(kw! { min_width: 0 });
    variant_card_5
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Shaped tabs · Left");
    variant_card_5
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"tabs\", tabPosition=\"left\", tabAlign=\"start\"");
    let mut tab_container_5 = variant_card_5.tabContainer(kw! {
        id: "tabs-variant-tabs-left", tabMode: "tabs", tabPosition: "left",
        tabAlign: "start", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_16 =
        tab_container_5.contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_16.textbox(kw! {
        id: "variant-name-tabs-left", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_17 = tab_container_5.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_17.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_18 = tab_container_5
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_18
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_18
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_6 = tab_variants.section(kw! { min_width: 0 });
    variant_card_6
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Underline · Left");
    variant_card_6
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"underline\", tabPosition=\"left\", tabAlign=\"start\"");
    let mut tab_container_6 = variant_card_6.tabContainer(kw! {
        id: "tabs-variant-underline-left", tabMode: "underline", tabPosition: "left",
        tabAlign: "start", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_19 =
        tab_container_6.contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_19.textbox(kw! {
        id: "variant-name-underline-left", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_20 = tab_container_6.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_20.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_21 = tab_container_6
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_21
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_21
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_7 = tab_variants.section(kw! { min_width: 0 });
    variant_card_7
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Shaped tabs · Right");
    variant_card_7
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"tabs\", tabPosition=\"right\", tabAlign=\"start\"");
    let mut tab_container_7 = variant_card_7.tabContainer(kw! {
        id: "tabs-variant-tabs-right", tabMode: "tabs", tabPosition: "right",
        tabAlign: "start", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_22 =
        tab_container_7.contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_22.textbox(kw! {
        id: "variant-name-tabs-right", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_23 = tab_container_7.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_23.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_24 = tab_container_7
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_24
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_24
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_8 = tab_variants.section(kw! { min_width: 0 });
    variant_card_8
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Underline · Right");
    variant_card_8
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"underline\", tabPosition=\"right\", tabAlign=\"start\"");
    let mut tab_container_8 = variant_card_8.tabContainer(kw! {
        id: "tabs-variant-underline-right", tabMode: "underline", tabPosition: "right",
        tabAlign: "start", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_25 =
        tab_container_8.contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_25.textbox(kw! {
        id: "variant-name-underline-right", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_26 = tab_container_8.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_26.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_27 = tab_container_8
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_27
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_27
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    reference
        .h2(kw! {})
        .set_text("Align the labels along the strip");
    let mut tab_alignment = reference.section(kw! {
        id: "tab-alignment", display: "grid",
        grid_template_columns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
        gap: "16px", width: "100%", max_width: "72rem",
    });
    let mut variant_card_9 = tab_alignment.section(kw! { min_width: 0 });
    variant_card_9
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Horizontal · Left");
    variant_card_9
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"underline\", tabPosition=\"top\", tabAlign=\"start\"");
    let mut tab_container_9 = variant_card_9.tabContainer(kw! {
        id: "tabs-variant-align-top-start", tabMode: "underline", tabPosition: "top",
        tabAlign: "start", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_28 =
        tab_container_9.contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_28.textbox(kw! {
        id: "variant-name-align-top-start", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_29 = tab_container_9.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_29.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_30 = tab_container_9
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_30
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_30
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_10 = tab_alignment.section(kw! { min_width: 0 });
    variant_card_10
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Horizontal · Center");
    variant_card_10
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"underline\", tabPosition=\"top\", tabAlign=\"center\"");
    let mut tab_container_10 = variant_card_10.tabContainer(kw! {
        id: "tabs-variant-align-top-center", tabMode: "underline", tabPosition: "top",
        tabAlign: "center", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_31 = tab_container_10
        .contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_31.textbox(kw! {
        id: "variant-name-align-top-center", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_32 = tab_container_10.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_32.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_33 = tab_container_10
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_33
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_33
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_11 = tab_alignment.section(kw! { min_width: 0 });
    variant_card_11
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Horizontal · Right");
    variant_card_11
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"underline\", tabPosition=\"top\", tabAlign=\"end\"");
    let mut tab_container_11 = variant_card_11.tabContainer(kw! {
        id: "tabs-variant-align-top-end", tabMode: "underline", tabPosition: "top",
        tabAlign: "end", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_34 = tab_container_11
        .contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_34.textbox(kw! {
        id: "variant-name-align-top-end", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_35 = tab_container_11.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_35.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_36 = tab_container_11
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_36
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_36
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_12 = tab_alignment.section(kw! { min_width: 0 });
    variant_card_12
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Vertical · Top");
    variant_card_12
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"underline\", tabPosition=\"left\", tabAlign=\"start\"");
    let mut tab_container_12 = variant_card_12.tabContainer(kw! {
        id: "tabs-variant-align-left-start", tabMode: "underline", tabPosition: "left",
        tabAlign: "start", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_37 = tab_container_12
        .contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_37.textbox(kw! {
        id: "variant-name-align-left-start", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_38 = tab_container_12.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_38.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_39 = tab_container_12
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_39
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_39
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_13 = tab_alignment.section(kw! { min_width: 0 });
    variant_card_13
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Vertical · Center");
    variant_card_13
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"underline\", tabPosition=\"left\", tabAlign=\"center\"");
    let mut tab_container_13 = variant_card_13.tabContainer(kw! {
        id: "tabs-variant-align-left-center", tabMode: "underline", tabPosition: "left",
        tabAlign: "center", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_40 = tab_container_13
        .contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_40.textbox(kw! {
        id: "variant-name-align-left-center", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_41 = tab_container_13.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_41.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_42 = tab_container_13
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_42
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_42
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    let mut variant_card_14 = tab_alignment.section(kw! { min_width: 0 });
    variant_card_14
        .h2(kw! { font_size: "1rem", margin: "0 0 6px" })
        .set_text("Vertical · Bottom");
    variant_card_14
        .p(kw! {
            font_family: "var(--gramlot-font-code)", font_size: ".8rem", margin: "0 0 8px",
        })
        .set_text("tabMode=\"underline\", tabPosition=\"left\", tabAlign=\"end\"");
    let mut tab_container_14 = variant_card_14.tabContainer(kw! {
        id: "tabs-variant-align-left-end", tabMode: "underline", tabPosition: "left",
        tabAlign: "end", height: "200px", width: "100%",
        border: "1px solid var(--gramlot-border-control)", rounded: 6,
    });
    let mut content_pane_43 = tab_container_14
        .contentPane(kw! { pageName: "profile", title: "Profile", padding: "12px" });
    content_pane_43.textbox(kw! {
        id: "variant-name-align-left-end", value: "^.name", lbl: "Customer name",
        width: "100%", max_width: "15rem", live: true,
    });
    let mut content_pane_44 = tab_container_14.contentPane(kw! {
        pageName: "messages", title: "Messages", icon: "document", badge: "^.unread",
        badge_color: "^.badgeColor", padding: "12px",
    });
    content_pane_44.textBoxArea(
        kw! { value: "^.variantMessage", lbl: "Message", rows: 2, width: "100%", live: true },
    );
    let mut content_pane_45 = tab_container_14
        .contentPane(kw! { pageName: "activity", title: "Activity", padding: "12px" });
    content_pane_45
        .h3(kw! { font_size: "1rem" })
        .set_text("Customer updated");
    content_pane_45
        .p(kw! { mask: "Latest name: {}" })
        .set_text("^.name");
    page
}

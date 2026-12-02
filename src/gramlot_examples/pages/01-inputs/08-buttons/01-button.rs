use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut tabs = page.tabContainer(kw! {height: "min(38rem, 70vh)", tabMode: "underline"});

    // Actions and timing
    {
        let mut page = tabs.contentPane(kw! {title: "Actions and timing", pageName: "commands", datapath: "commands", padding: "12px", class: "example-page stack"});
        let mut actions = page.formlet(kw! { columns: 2, max_width: "32rem" });
        actions
            .button(kw! {
                id: "command-add", icon: "new", disabled: "^.paused",
                action: "this.SET('.total', this.GET('.total') + 1)",
            })
            .set_text("Add one");
        actions
            .toggleButton(kw! {
                id: "command-pause", value: "^.paused",
            })
            .set_text("Pause counting");

        let mut choices = actions.dropDownButton(kw! {
            id: "command-more", disabled: "^.paused",
            action: "this.SET('.total', this.GET('.total') + 5)",
        });
        choices.set_text("Add five");
        let mut menu = choices.menu(kw! {});
        menu.menuline(kw! {
            id: "command-ten", caption: "Add ten", code: "ten", action: "this.SET('.total', this.GET('.total') + 10)",
        });
        actions
            .div(kw! { lbl: "Total", id: "command-total" })
            .set_text("^.total");

        actions
            .button(kw! {
                id: "command-confirm", icon: "confirm", ask: "Run this command?",
                action: "this.SET('.result', 'Confirmed')",
            })
            .set_text("Confirm action");
        actions
            .button(kw! {
                id: "command-delay", _delay: 300, action: "this.SET('.result', 'Delayed: ' + _counter)",
            })
            .set_text("Delayed command");
        actions
            .html_button(kw! {
                r#type: "button", id: "command-native", width: "fit-content",
                connect_onclick: "this.SET('.result', 'Explicit HTML event')",
            })
            .set_text("Plain HTML");
        page.p(kw! { id: "command-result" }).set_text("^.result");
    }

    // Toggle
    {
        let mut main_content = tabs.contentPane(kw! {title: "Toggle", pageName: "toggle", datapath: "toggle", padding: "12px", class: "example-page stack"});
        let mut fields =
            main_content.formlet(kw! { columns: 1, max_width: "26rem", lbl_position: "L" });
        fields
            .toggleButton(kw! {
                id: "toggle-command", value: "^.enabled", readonly: "^.readonly",
                disabled: "^.disabled",
                action: "this.SET('.result', this.GET('.enabled') ? 'Enabled' : 'Disabled')",
                default: false,
            })
            .set_text("Enabled");
        fields.checkbox(kw! { value: "^.enabled", lbl: "Same Data", id: "toggle-checkbox" });
        fields.checkbox(kw! { value: "^.readonly", lbl: "Read only", default: false });
        fields.checkbox(kw! { value: "^.disabled", lbl: "Disabled", default: false });
        main_content
            .p(kw! { id: "toggle-result" })
            .set_text("^.result");
    }

    // Dropdown
    {
        let mut main_content = tabs.contentPane(kw! {title: "Dropdown", pageName: "dropdown", datapath: "export", padding: "12px", class: "example-page stack"});
        let mut actions = main_content.div(kw! { class: "card stack", max_width: "26rem" });
        let mut dropdown = actions.dropDownButton(kw! {
            id: "export-command", icon: "download", persist: true,
            action: "this.SET('.result', 'Default export')",
        });
        dropdown.set_text("Export");
        let mut menu = dropdown.menu(kw! {});
        menu.menuline(kw! {
            caption: "Export CSV", code: "csv", id: "export-csv",
            action: "this.SET('.result', 'CSV export')",
        });
        menu.menuline(kw! {
            caption: "Export PDF", code: "pdf", id: "export-pdf",
            action: "this.SET('.result', 'PDF export')",
        });
        menu.menuline(kw! {}).set_text("-");
        menu.menuline(kw! {
            caption: "Unavailable", code: "unavailable", disabled: true,
            action: "this.SET('.result', 'Unavailable')",
        });
        main_content
            .p(kw! { id: "dropdown-result" })
            .set_text("^.result");
    }
    page
}

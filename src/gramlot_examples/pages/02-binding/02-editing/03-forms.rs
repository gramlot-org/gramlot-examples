use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut div_node = page.div(kw! { class: "example-page stack", datapath: "form" });
    let mut div = div_node.formlet(kw! { col_min_width: "22rem" });
    let mut form = div.form(kw! {});
    let mut group = form.fieldset(kw! {});
    group.legend(kw! {}).set_text("Identity");
    let mut identity_fields = group.formlet(kw! { col_min_width: "14rem" });
    identity_fields.input(kw! { lbl: "Name", r#type: "text", id: "name", name: "name", value: "^.name", required: true });
    identity_fields.input(kw! { lbl: "Email", r#type: "email", id: "email", name: "email", value: "^.email",
        placeholder: "name@example.org",
    });
    identity_fields.input(kw! { lbl: "Search", r#type: "search", id: "search", name: "search", value: "^.search",
        placeholder: "Find a topic",
    });
    identity_fields.input(kw! { lbl: "Website", r#type: "url", id: "website", name: "website", value: "^.website",
        placeholder: "https://example.org",
    });
    identity_fields.input(kw! { lbl: "Telephone", r#type: "tel", id: "telephone", name: "telephone", value: "^.telephone",
        placeholder: "+1 555 0100",
    });
    identity_fields.input(kw! { lbl: "Password", r#type: "password", id: "password", name: "password", value: "^.password",
        minlength: 8,
    });
    let mut group = form.fieldset(kw! {});
    group.legend(kw! {}).set_text("Choices and ranges");
    let mut choice_fields = group.formlet(kw! { col_min_width: "14rem" });
    choice_fields.input(kw! { lbl: "Quantity", r#type: "number", id: "quantity", name: "quantity", value: "^.quantity", min: 1,
        max: 20,
    });
    choice_fields.input(kw! { lbl: "Date", r#type: "date", id: "date", name: "date", value: "^.date" });
    choice_fields.input(kw! { lbl: "Time", r#type: "time", id: "time", name: "time", value: "^.time" });
    choice_fields.input(kw! { lbl: "Month", r#type: "month", id: "month", name: "month", value: "^.month" });
    choice_fields.input(kw! { lbl: "Week", r#type: "week", id: "week", name: "week", value: "^.week" });
    choice_fields.input(kw! { lbl: "Accent", r#type: "color", id: "accent", name: "accent", value: "^.accent" });
    choice_fields.input(kw! { lbl: "Intensity", r#type: "range", id: "intensity", name: "intensity", value: "^.intensity",
        min: 0, max: 100, step: 5, live: true,
    });
    let mut select = choice_fields.select(kw! { lbl: "Region", id: "region", name: "region", value: "^.region" });
    for (label, value) in [("North", "north"), ("South", "south"), ("West", "west")] {
        select.option(kw! { value: value }).set_text(label);
    }
    let mut select_2 = choice_fields.select(kw! { lbl: "Topics (multiple)", id: "topics", name: "topics", multiple: true, size: 3, value: "^.topics" });
    for (label, value) in [("HTML", "html"), ("SVG", "svg"), ("Source", "source")] {
        select_2.option(kw! { value: value }).set_text(label);
    }
    choice_fields.textarea(kw! { lbl: "Note", id: "note", name: "note", rows: 3, value: "^.note" });
    let mut group = form.fieldset(kw! {});
    group.legend(kw! {}).set_text("Flags and states");
    let mut flags_and_actions = group.formlet(kw! { col_min_width: "14rem" });
    flags_and_actions.input(kw! { lbl: "Receive updates", r#type: "checkbox", id: "updates", name: "updates", value: "^.updates" });
    flags_and_actions.input(kw! { lbl: "Daily", r#type: "radio", id: "daily", group: "frequency", value: "^.frequency.daily" },
    );
    flags_and_actions.input(kw! { lbl: "Weekly", r#type: "radio", id: "weekly", group: "frequency", value: "^.frequency.weekly",
    });
    flags_and_actions.input(kw! { lbl: "Read-only code", r#type: "text", id: "code", value: "DEMO-01", readonly: true });
    flags_and_actions.input(kw! { lbl: "Unavailable choice", r#type: "text", id: "unavailable", value: "Disabled", disabled: true });
    flags_and_actions.input(kw! { lbl: "Attachment", r#type: "file", id: "attachment", name: "attachment" });
    form.html_button(kw! { r#type: "submit", disabled: true })
        .set_text("Submit unavailable");
    let mut data_record = div.aside(kw! { class: "card stack" });
    data_record.h2(kw! {}).set_text("The Data record");
    let mut dl = data_record.formlet(kw! { columns: 2, col_min_width: "12rem" });
    dl.div(kw! { lbl: "name", id: "out-name" }).set_text("^.name");
    dl.div(kw! { lbl: "email", id: "out-email" }).set_text("^.email");
    dl.div(kw! { lbl: "search", id: "out-search" }).set_text("^.search");
    dl.div(kw! { lbl: "website", id: "out-website" }).set_text("^.website");
    dl.div(kw! { lbl: "telephone", id: "out-telephone" }).set_text("^.telephone");
    dl.div(kw! { lbl: "quantity", id: "out-quantity" }).set_text("^.quantity");
    dl.div(kw! { lbl: "date", id: "out-date" }).set_text("^.date");
    dl.div(kw! { lbl: "time", id: "out-time" }).set_text("^.time");
    dl.div(kw! { lbl: "month", id: "out-month" }).set_text("^.month");
    dl.div(kw! { lbl: "week", id: "out-week" }).set_text("^.week");
    dl.div(kw! { lbl: "accent", id: "out-accent" }).set_text("^.accent");
    dl.div(kw! { lbl: "intensity", id: "out-intensity" }).set_text("^.intensity");
    dl.div(kw! { lbl: "region", id: "out-region" }).set_text("^.region");
    dl.div(kw! { lbl: "topics", id: "out-topics" }).set_text("^.topics");
    dl.div(kw! { lbl: "note", id: "out-note" }).set_text("^.note");
    dl.div(kw! { lbl: "updates", id: "out-updates" }).set_text("^.updates");
    dl.div(kw! { lbl: "frequency.weekly", id: "out-weekly" })
        .set_text("^.frequency.weekly");
    page
}

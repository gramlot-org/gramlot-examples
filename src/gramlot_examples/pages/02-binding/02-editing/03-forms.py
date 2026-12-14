from gramlot_examples.gallery import GalleryPage

SHOWN = ("name", "email", "search", "website", "telephone", "quantity", "date", "time", "month",
         "week", "accent", "intensity", "region", "topics", "note", "updates")


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="form")
        layout = pane.formlet(col_min_width="22rem")
        form = layout.form()
        self.identity_fields(form)
        self.choice_fields(form)
        self.flags_and_actions(form)
        self.data_record(layout)

    def identity_fields(self, form):
        group = form.fieldset()
        group.legend("Identity")
        identity = group.formlet(col_min_width="14rem")
        self.field(identity, "Name", "name", "text", required=True)
        self.field(identity, "Email", "email", "email", placeholder="name@example.org")
        self.field(identity, "Search", "search", "search", placeholder="Find a topic")
        self.field(identity, "Website", "website", "url", placeholder="https://example.org")
        self.field(identity, "Telephone", "telephone", "tel", placeholder="+1 555 0100")
        self.field(identity, "Password", "password", "password", minlength=8)

    def choice_fields(self, form):
        group = form.fieldset()
        group.legend("Choices and ranges")
        choices = group.formlet(col_min_width="14rem")
        self.field(choices, "Quantity", "quantity", "number", min=1, max=20)
        for kind in ("date", "time", "month", "week"):
            self.field(choices, kind.title(), kind, kind)
        self.field(choices, "Accent", "accent", "color")
        self.field(choices, "Intensity", "intensity", "range", min=0, max=100, step=5, live=True)
        select = choices.select(lbl="Region", id="region", name="region", value="^.region")
        for value in ("North", "South", "West"):
            select.option(value, value=value.lower())
        topics = choices.select(lbl="Topics (multiple)", id="topics", name="topics", multiple=True, size=3, value="^.topics")
        for topic in ("HTML", "SVG", "Source"):
            topics.option(topic, value=topic.lower())
        choices.textarea(lbl="Note", id="note", name="note", rows=3, value="^.note")

    def flags_and_actions(self, form):
        group = form.fieldset()
        group.legend("Flags and states")
        options = group.formlet(col_min_width="14rem")
        options.input(lbl="Receive updates", type="checkbox", id="updates", name="updates", value="^.updates")
        for value in ("daily", "weekly"):
            options.input(lbl=value.title(), type="radio", id=value, group="frequency", value=f"^.frequency.{value}")
        options.input(lbl="Read-only code", type="text", id="code", value="DEMO-01", readonly=True)
        options.input(lbl="Unavailable choice", type="text", id="unavailable", value="Disabled", disabled=True)
        options.input(lbl="Attachment", type="file", id="attachment", name="attachment")
        form.html_button("Submit unavailable", type="submit", disabled=True)

    def data_record(self, layout):
        record = layout.aside(class_="card stack")
        record.h2("The Data record")
        facts = record.formlet(columns=2, col_min_width="12rem")
        for key in SHOWN:
            facts.div(f"^.{key}", lbl=key, id=f"out-{key}")
        facts.div("^.frequency.weekly", lbl="frequency.weekly", id="out-weekly")


    def field(self, parent, label, key, kind, **attrs):
        parent.input(lbl=label, type=kind, id=key, name=key, value=f"^.{key}", **attrs)

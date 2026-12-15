from gramlot import source
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        main_content = root.main(class_="grouplet-demo", datapath="customer")
        toolbar = main_content.menu(presentation="bar", aria_label="Customer details")
        toolbar.menuline(group=True).filteringSelect(lbl="Customer type", id="customer-kind", value="^.kind",
            values="person:Private customer,company:Company")
        toolbar.menuline(group=True).span("Draft held in this page", class_="demo-badge")
        workspace = main_content.div(class_="demo-workspace")
        workspace.grouplet(id="customer-fields", remote="customer_fields", remote_kind="^.kind", class_="demo-panel")
        summary = workspace.groupBox(lbl="Contact preview", class_="demo-summary")
        summary.strong("^.email", id="customer-email-summary")
        summary.p("^.phone", id="customer-phone-summary")
        summary.p("^.notes", id="customer-notes-summary")

    @source
    def customer_fields(self, root, kind):
        root.h2({"person": "Private customer", "company": "Company"}[kind], id="customer-section-title")
        fields = root.formlet(columns=2)
        identity = [("first_name", "First name"), ("last_name", "Last name")] if kind == "person" else [("company", "Company name"), ("vat", "VAT number")]
        for name, label in identity + [("email", "Email"), ("phone", "Phone")]:
            fields.textbox(value=f"^.{name}", lbl=label, id=f"customer-{name}", live=True)
        root.textbox(value="^.notes", lbl="Contact notes", id="customer-notes", live=True)

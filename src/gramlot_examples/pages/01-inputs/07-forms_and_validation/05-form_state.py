import asyncio

from gramlot import endpoint
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        main_content = root.main(class_="example-page stack", max_width="48rem")
        form = main_content.groupBox(lbl="Profile", form=True, datapath="record",
            selfsubscribe_formStatus="this.SET('ui.status',p_0.status); this.SET('ui.canSave',p_0.canSave);")
        self.fields(form.formlet(columns=2, col_min_width="16rem", lbl_position="TL", box_c_width="100%"))
        self.actions(form)
        main_content.p("^ui.notice", color="var(--gramlot-text-secondary)")
        panel = main_content.groupBox(lbl="Current Data", datapath="record")
        facts = panel.formlet(columns=2, col_min_width="14rem", lbl_position="L")
        facts.div("^.name", lbl="Name")
        facts.div("^.amount", lbl="Amount")
        facts.div("^.date", lbl="Date", format="short", dtype="D")
        facts.div("^.code", lbl="Code")

    def fields(self, form):
        form.textbox(id="form-name", value="^.name", lbl="Name", validate_notnull=True)
        form.numberTextBox(id="form-amount", value="^.amount", lbl="Amount (zero or more)", validate_min=0)
        form.dateTextBox(id="form-date", value="^.date", lbl="Date", validate_notnull=True)
        form.textbox(id="form-code", value="^.code", lbl="Code (remote check)",
                     validate_remote="check_code", validate_timeout=3000)

    def actions(self, form):
        bar = form.menu(presentation="bar", aria_label="Profile actions")
        bar.menuline(group=True).span("^ui.status", id="form-status", role="status", font_weight="600",
                 color="^ui.status:=({ok:'var(--gramlot-success,#247044)',changed:'var(--gramlot-warning,#805600)',error:'var(--gramlot-error,#b3261e)',pending:'var(--gramlot-text-secondary)'}[{}])")
        bar.menuline(caption="Save locally", id="form-save", disabled="^ui.canSave:=!{}",
                   action="if(this.formState.accept()){this.SET('ui.notice','Local snapshot accepted. No server write.');}")
        bar.menuline(caption="Restore", id="form-restore", action="this.formState.restore(); this.SET('ui.notice','Restored the accepted snapshot.');")

    @endpoint
    async def check_code(self, value: str):
        await asyncio.sleep(0.4)
        return {"errorcode": "reserved", "message": "This code is reserved."} if value == "taken" else {"value": value}

"""Compose a fillable form from native controls in a Gramlot tray."""
from gramlot import Page as BasePage


class Page(BasePage):
    def main(self, root):
        editor = root.main(datapath="formEditor", padding="12px", class_="example-page stack")
        palette = editor.div(display="flex", flex_wrap="wrap", gap="6px", id="field-palette",
                             role="group", aria_label="Field palette", visible="^.preview:=!{}")
        for kind, title in [("text", "Text"), ("number", "Number"), ("checkbox", "Checkbox"),
                            ("select", "Dropdown"), ("range", "Slider"), ("date", "Date"),
                            ("datetime-local", "Date and time")]:
            palette.button(title).dataController(func="configureField", kind=kind, title=title)
        tools = editor.div(display="flex", align_items="center", gap="16px", flex_wrap="wrap")
        tools.input(type="checkbox", value="^.preview", lbl="Try form", id="form-preview")
        tools.input(type="file", accept="image/png,image/jpeg,image/webp,application/pdf",
                    lbl="Background", connect_onchange="pickBackground", visible="^.preview:=!{}")
        tools.button("Clear background", visible="^.backgroundKind:=!!{}").dataController(func="clearBackground")
        tools.span("^.fileError", role="alert")
        viewport = editor.div(overflow="auto", max_height="75vh", border="1px solid var(--gramlot-border)")
        sheet = viewport.div(position="relative", width="794px", height="1123px", background="white")
        sheet.img(src="^.imageUrl",
                  visible="^.backgroundKind:={} === 'image'", alt="", position="absolute",
                  width="100%", height="100%", object_fit="contain", pointer_events="none")
        sheet.iframe(src="^.pdfUrl",
                     visible="^.backgroundKind:={} === 'pdf'", title="PDF background", tabindex="-1",
                     position="absolute", width="100%", height="100%", border="0", pointer_events="none")
        sheet.trayPane(nodeId="formSheet", id="form-sheet", storepath=".layout", locked="^.preview",
                       width="100%", height="100%", background="transparent")
        self.field_dialog(editor)

    def field_dialog(self, editor):
        dialog = editor.dialog(title="Add a field", open="^.open", width="400px", height="430px")
        form = dialog.frame.center.formlet(columns=1, lbl_position="TL", padding="14px")
        form.textbox(lbl="Label", value="^.draft.label", live=True)
        form.textbox(lbl="Field name", value="^.draft.name", live=True)
        form.input(lbl="Initial value", type="^.draft.inputType", value="^.draft.initial",
                   visible="^.draft.kind:={} !== 'checkbox'")
        form.input(lbl="Initially checked", type="checkbox", value="^.draft.checked",
                   visible="^.draft.kind:={} === 'checkbox'")
        form.textarea(lbl="Options (one per line)", value="^.draft.options",
                      visible="^.draft.kind:={} === 'select'")
        limits = form.div(display="flex", gap="8px", visible="^.draft.kind:={} === 'range'")
        limits.input(lbl="Minimum", type="number", value="^.draft.min", width="80px")
        limits.input(lbl="Maximum", type="number", value="^.draft.max", width="80px")
        limits.input(lbl="Step", type="number", value="^.draft.step", width="70px")
        form.span("^.error", role="alert")
        actions = dialog.frame.bottom.div(display="flex", gap="8px", justify_content="end", padding="8px")
        actions.button("Cancel", action="this.SET('.open', false)")
        actions.button("Add field").dataController(func="addField")

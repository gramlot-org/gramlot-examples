"""Compose a fillable form from native controls in a Gramlot tray."""
from gramlot import Page as BasePage


class Page(BasePage):
    def main(self, root):
        editor = root.main(datapath="formEditor", padding="12px", class_="example-page stack")
        frame = editor.framePane(height="max(580px, 84vh)")
        tools = frame.top.div(role="toolbar", aria_label="Form editor", display="flex",
                              flex_wrap="wrap", align_items="center", gap="8px", padding="6px 8px")
        mode = tools.select(lbl="Mode", value="^.mode", lbl_position="L")
        mode.option("Edit", value="edit")
        mode.option("Use", value="use")
        tools.button("🎨", aria_label="Field palette", title="Field palette",
                     visible="^.preview:=!{}", action="this.SET('.paletteOpen', !this.GET('.paletteOpen'))")
        tools.button("▦", aria_label="Toggle grid", title="Toggle grid",
                     visible="^.preview:=!{}", action="this.SET('.grid', !this.GET('.grid'))")
        edit_tools = tools.div(display="contents", visible="^.preview:=!{}")
        edit_tools.input(type="checkbox", lbl="Autosnap", value="^.autoSnap")
        edit_tools.input(type="number", lbl="Grid (px)", min=1, max=100, step=1,
                    value="^.gridSize", width="5em")
        tools.input(type="file", accept="image/png,image/jpeg,image/webp,application/pdf",
                    lbl="Background", connect_onchange="pickBackground", visible="^.preview:=!{}")
        edit_tools.button("Clear background", visible="^.backgroundKind:=!!{}").dataController(func="clearBackground")
        tools.span("^.fileError", role="alert")
        editor.dataController(func="changeMode", mode="^.mode", _init=True)
        viewport = frame.center.div(overflow="auto", height="100%", border="1px solid var(--gramlot-border)")
        sheet = viewport.div(position="relative", width="794px", height="1123px", background="var(--gramlot-surface, Canvas)")
        sheet.img(src="^.imageUrl",
                  visible="^.backgroundKind:={} === 'image'", alt="", position="absolute",
                  width="100%", height="100%", object_fit="contain", pointer_events="none")
        sheet.iframe(src="^.pdfUrl",
                     visible="^.backgroundKind:={} === 'pdf'", title="PDF background", tabindex="-1",
                     position="absolute", width="100%", height="100%", border="0", pointer_events="none")
        sheet.formTrayPane(nodeId="formSheet", id="form-sheet", storepath=".layout", dropTypes="app/form-field", dropEffect="copy",
                       dropTargetCb="acceptField", onDrop="dropField", locked="^.preview",
                       autoSnap="^.autoSnap", gridVisible="^.showGrid", gridStep="^.step",
                       width="100%", height="100%", background="transparent")
        editor.dataFormula(result_path=".showGrid", formula="grid && !preview", grid="^.grid", preview="^.preview", _init=True)
        editor.dataFormula(result_path=".step", formula="Number.isInteger(size) && size > 0 ? size : 0",
                           size="^.gridSize", _init=True)
        self.palette(editor)
        self.field_dialog(editor)

    def palette(self, editor):
        window = editor.floatingPane(title="Field palette", open="^.paletteOpen", movable=True,
                                     resizable=True, width="320px", height="420px")
        tabs = window.frame.center.tabContainer(selectedPage="^.tab", height="100%")
        objects = tabs.contentPane(pageName="objects", title="Objects", padding="10px")
        palette = objects.div(display="flex", flex_wrap="wrap", gap="6px")
        for kind, title in [("text", "Text"), ("number", "Number"), ("checkbox", "Checkbox"),
                            ("select", "Dropdown"), ("range", "Slider"), ("date", "Date"),
                            ("datetime-local", "Date and time")]:
            palette.button(title, draggable=True, effectAllowed="copy", fieldKind=kind, fieldTitle=title,
                           onDrag="dragField").dataController(func="configureField", kind=kind, title=title)
        properties = tabs.contentPane(pageName="properties", title="Properties", padding="10px")
        properties.span("Select a field on the sheet.", visible="^.current:=!{}")
        properties.div(nodeId="formProperties", visible="^.current:=!!{}")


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

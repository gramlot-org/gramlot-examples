import {Bag, Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {
    main(root) {
        const editor = root.main({datapath: "formEditor", padding: "12px", class: "example-page stack"});
        const palette = editor.div({display: "flex", flex_wrap: "wrap", gap: "6px", id: "field-palette", role: "group", aria_label: "Field palette", visible: "^.preview:=!{}"});
        for (const [kind, title] of [["text", "Text"], ["number", "Number"], ["checkbox", "Checkbox"], ["select", "Dropdown"], ["range", "Slider"], ["date", "Date"], ["datetime-local", "Date and time"]]) {
            palette.button(title).dataController({func: "configureField", kind: kind, title: title});
        }
        const tools = editor.div({display: "flex", align_items: "center", gap: "16px", flex_wrap: "wrap"});
        tools.input({type: "checkbox", value: "^.preview", lbl: "Try form", id: "form-preview"});
        tools.input({type: "file", accept: "image/png,image/jpeg,image/webp,application/pdf", lbl: "Background", connect_onchange: "pickBackground", visible: "^.preview:=!{}"});
        tools.button("Clear background", {visible: "^.backgroundKind:=!!{}"}).dataController({func: "clearBackground"});
        tools.span("^.fileError", {role: "alert"});
        const viewport = editor.div({overflow: "auto", max_height: "75vh", border: "1px solid var(--gramlot-border)"});
        const sheet = viewport.div({position: "relative", width: "794px", height: "1123px", background: "white"});
        sheet.img({src: "^.imageUrl", visible: "^.backgroundKind:={} === 'image'", alt: "", position: "absolute", width: "100%", height: "100%", object_fit: "contain", pointer_events: "none"});
        sheet.iframe({src: "^.pdfUrl", visible: "^.backgroundKind:={} === 'pdf'", title: "PDF background", tabindex: "-1", position: "absolute", width: "100%", height: "100%", border: "0", pointer_events: "none"});
        sheet.trayPane({nodeId: "formSheet", id: "form-sheet", storepath: ".layout", locked: "^.preview", width: "100%", height: "100%", background: "transparent"});
        this.fieldDialog(editor);
    }

    fieldDialog(editor) {
        const dialog = editor.dialog({title: "Add a field", open: "^.open", width: "400px", height: "430px"});
        const form = dialog.frame.center.formlet({columns: 1, lbl_position: "TL", padding: "14px"});
        form.textbox({lbl: "Label", value: "^.draft.label", live: true});
        form.textbox({lbl: "Field name", value: "^.draft.name", live: true});
        form.input({lbl: "Initial value", type: "^.draft.inputType", value: "^.draft.initial", visible: "^.draft.kind:={} !== 'checkbox'"});
        form.input({lbl: "Initially checked", type: "checkbox", value: "^.draft.checked", visible: "^.draft.kind:={} === 'checkbox'"});
        form.textarea({lbl: "Options (one per line)", value: "^.draft.options", visible: "^.draft.kind:={} === 'select'"});
        const limits = form.div({display: "flex", gap: "8px", visible: "^.draft.kind:={} === 'range'"});
        limits.input({lbl: "Minimum", type: "number", value: "^.draft.min", width: "80px"});
        limits.input({lbl: "Maximum", type: "number", value: "^.draft.max", width: "80px"});
        limits.input({lbl: "Step", type: "number", value: "^.draft.step", width: "70px"});
        form.span("^.error", {role: "alert"});
        const actions = dialog.frame.bottom.div({display: "flex", gap: "8px", justify_content: "end", padding: "8px"});
        actions.button("Cancel", {action: "this.SET('.open', false)"});
        actions.button("Add field").dataController({func: "addField"});
    }
}

export class Logic {
    configureField(node, {kind, title}) {
        const sequence = (node.GET('.sequence') || 0) + 1;
        const inputType = ['date', 'datetime-local', 'number'].includes(kind) ? kind : kind === 'range' ? 'number' : 'text';
        node.SET('.draft', new Bag({kind, label:title, name:'field_' + sequence, inputType,
            initial:kind === 'range' ? 50 : null, checked:false, options:'', min:0, max:100, step:1}));
        node.SET('.error', '');
        node.SET('.open', true);
    }
    addField(node) {
        const draft = node.GET('.draft');
        const key = (draft.getItem('name') || '').trim();
        const label = (draft.getItem('label') || '').trim();
        const kind = draft.getItem('kind');
        let value = draft.getItem('initial');
        const limits = {};
        let options = [];
        if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(key)) return node.SET('.error', 'Start the field name with a letter. Use letters, digits and underscores.');
        if (!label) return node.SET('.error', 'Enter a label.');
        if (node.GET('.layout').getNode(key)) return node.SET('.error', 'That field name is already in use.');
        if (kind === 'checkbox') value = draft.getItem('checked');
        if (kind === 'select') {
            options = (draft.getItem('options') || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
            if (!options.length || new Set(options).size !== options.length)
                return node.SET('.error', 'Enter one distinct option per line.');
            if (value && !options.includes(value)) return node.SET('.error', 'Choose an initial value from the options.');
            value = value || options[0];
        }
        if (kind === 'range') {
            for (const name of ['min','max','step']) limits[name] = draft.getItem(name);
            if (!Object.values(limits).every(Number.isFinite) || limits.max <= limits.min || limits.step <= 0)
                return node.SET('.error', 'Set a maximum above the minimum and a positive step.');
            if (!Number.isFinite(value) || value < limits.min || value > limits.max)
                return node.SET('.error', 'The initial slider value must be within its range.');
            const steps = (value - limits.min) / limits.step;
            if (Math.abs(steps - Math.round(steps)) > 1e-8) return node.SET('.error', 'Align the initial value with the slider step.');
        }
        const index = node.GET('.sequence') || 0;
        node.SET('.layout.' + key, new Bag({left:16 + (index % 3) * 252, top:16 + (Math.floor(index / 3) % 12) * 88,
            width:232, height:72, layer:index, selected:false, rotation:0, scale:1, value}));
        const tray = node.builder.nodeById('formSheet');
        const card = tray.div({node_label:key, lbl:label, datapath:'.layout.' + key, closable:true, minWidth:110, minHeight:54});
        const binding = {value:'^.value', aria_label:label, width:kind === 'checkbox' ? 'auto' : '100%'};
        if (kind === 'select') {
            const select = card.select(binding);
            for (const option of options) select.option(option, {value:option});
        } else {
            card.input({...binding, type:kind, ...limits});
        }
        node.SET('.sequence', index + 1);
        node.SET('.open', false);
    }
    clearBackground(node) {
        node.SET('.fileRequest', (node.GET('.fileRequest') || 0) + 1);
        node.SET('.backgroundKind', null);
        node.SET('.imageUrl', null);
        node.SET('.pdfUrl', null);
        node.SET('.fileError', '');
    }
    async pickBackground(node, event) {
        const file = event.target.files[0];
        if (!file) return;
        event.target.value = '';
        const request = (node.GET('.fileRequest') || 0) + 1;
        node.SET('.fileRequest', request);
        const pdf = file.type === 'application/pdf';
        if (!pdf && !['image/png','image/jpeg','image/webp'].includes(file.type))
            return node.SET('.fileError', 'Choose a PNG, JPEG, WebP or PDF.');
        try {
            const url = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(reader.error);
                reader.readAsDataURL(file);
            });
            if (node.GET('.fileRequest') !== request) return;
            node.SET('.imageUrl', pdf ? null : url);
            node.SET('.pdfUrl', pdf ? url + '#toolbar=0&navpanes=0&view=Fit' : null);
            node.SET('.backgroundKind', pdf ? 'pdf' : 'image');
            node.SET('.fileError', '');
        } catch {
            if (node.GET('.fileRequest') === request) node.SET('.fileError', 'Could not read the background file.');
        }
    }
}

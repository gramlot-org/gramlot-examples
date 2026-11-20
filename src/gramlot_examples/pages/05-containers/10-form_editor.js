import {Bag, Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {
    main(root) {
        const editor = root.main({datapath: "formEditor", padding: "12px", class: "example-page stack"});
        const frame = editor.framePane({height: "max(580px, 84vh)"});
        const tools = frame.top.div({role:"toolbar", aria_label:"Form editor", display:"flex",
            flex_wrap:"wrap", align_items:"center", gap:"8px", padding:"6px 8px"});
        const mode = tools.select({lbl: "Mode", value: "^.mode", lbl_position: "L"});
        mode.option("Edit", {value: "edit"});
        mode.option("Use", {value: "use"});
        tools.button("🎨", {aria_label: "Field palette", title: "Field palette", visible: "^.preview:=!{}", action: "this.SET('.paletteOpen', !this.GET('.paletteOpen'))"});
        tools.button("▦", {aria_label: "Toggle grid", title: "Toggle grid", visible: "^.preview:=!{}", action: "this.SET('.grid', !this.GET('.grid'))"});
        const edit_tools = tools.div({display:"contents", visible:"^.preview:=!{}"});
        edit_tools.input({type:"checkbox", lbl:"Autosnap", value:"^.autoSnap"});
        edit_tools.input({type: "number", lbl: "Grid (px)", min: 1, max: 100, step: 1, value: "^.gridSize", width:"5em"});
        tools.input({type: "file", accept: "image/png,image/jpeg,image/webp,application/pdf", lbl: "Background", connect_onchange: "pickBackground", visible: "^.preview:=!{}"});
        edit_tools.button("Clear background", {visible: "^.backgroundKind:=!!{}"}).dataController({func: "clearBackground"});
        tools.span("^.fileError", {role: "alert"});
        editor.dataController({func: "changeMode", mode: "^.mode", _init: true});
        const viewport = frame.center.div({overflow: "auto", height: "100%", border: "1px solid var(--gramlot-border)"});
        const sheet = viewport.div({position: "relative", width: "794px", height: "1123px", background: "var(--gramlot-surface, Canvas)"});
        sheet.img({src: "^.imageUrl", visible: "^.backgroundKind:={} === 'image'", alt: "", position: "absolute", width: "100%", height: "100%", object_fit: "contain", pointer_events: "none"});
        sheet.iframe({src: "^.pdfUrl", visible: "^.backgroundKind:={} === 'pdf'", title: "PDF background", tabindex: "-1", position: "absolute", width: "100%", height: "100%", border: "0", pointer_events: "none"});
        sheet.formTrayPane({nodeId: "formSheet", id: "form-sheet", storepath: ".layout", dropTypes:"app/form-field", dropEffect:"copy", dropTargetCb:"acceptField", onDrop:"dropField", locked: "^.preview", autoSnap:"^.autoSnap", gridVisible: "^.showGrid", gridStep: "^.step", width: "100%", height: "100%", background: "transparent"});
        editor.dataFormula({result_path:".showGrid", formula:"grid && !preview", grid:"^.grid", preview:"^.preview", _init:true});
        editor.dataFormula({result_path: ".step", formula: "Number.isInteger(size) && size > 0 ? size : 0", size: "^.gridSize", _init: true});
        this.palette(editor);
        this.fieldDialog(editor);
    }

    palette(editor) {
        const window = editor.floatingPane({title: "Field palette", open: "^.paletteOpen", movable: true, resizable: true, width: "320px", height: "420px"});
        const tabs = window.frame.center.tabContainer({selectedPage: "^.tab", height: "100%"});
        const objects = tabs.contentPane({pageName: "objects", title: "Objects", padding: "10px"});
        const palette = objects.div({display: "flex", flex_wrap: "wrap", gap: "6px"});
        for (const [kind, title] of [["text", "Text"], ["number", "Number"], ["checkbox", "Checkbox"], ["select", "Dropdown"], ["range", "Slider"], ["date", "Date"], ["datetime-local", "Date and time"]]) {
            palette.button(title, {draggable:true, effectAllowed:"copy", fieldKind:kind, fieldTitle:title, onDrag:"dragField"}).dataController({func: "configureField", kind: kind, title: title});
        }
        const properties = tabs.contentPane({pageName: "properties", title: "Properties", padding: "10px"});
        properties.span("Select a field on the sheet.", {visible: "^.current:=!{}"});
        properties.div({nodeId: "formProperties", visible:"^.current:=!!{}"});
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
    dragField(node, {dragValues}) {
        dragValues['app/form-field'] = {kind:node.getAttr('fieldKind'), title:node.getAttr('fieldTitle')};
    }
    acceptField(node) {
        return !node.GET('.preview');
    }
    dropField(node, {dropValues, placement}) {
        this.configureField(node, {...dropValues['app/form-field'], placement});
    }

    changeMode(node, {mode}) {
        const preview = mode === 'use';
        node.SET('.preview', preview);
        if (preview) {
            node.SET('.paletteOpen', false);
            node.SET('.open', false);
        }
    }

    inspectField(node, {selected, key, kind}) {
        const editor = node.builder.nodeById('formSheet');
        if (!selected) {
            if (editor.GET('.current') === key) editor.SET('.current', null);
            return;
        }
        if (editor.GET('.preview')) return;
        const host = node.builder.nodeById('formProperties');
        if (host.staticValue?.getNode('fields')) host.staticValue.popNode('fields');
        const form = host.formlet({node_label:'fields', datapath:'.layout.' + key, columns:1, lbl_position:'TL'});
        form.textbox({lbl:'Label', value:'^.caption', live:true});
        if (kind === 'select') {
            form.textarea({lbl:'Options (one per line)', value:'^.optionText'});
            form.button('Apply options').dataController({func:'updateOptions', key});
            form.span('^.optionError', {role:'alert'});
        } else {
            form.input({lbl:'Value', type:kind, value:'^.value',
                ...(kind === 'range' ? {min:'^.min', max:'^.max', step:'^.step'} : {})});
        }
        if (kind === 'range') {
            for (const [name, label] of [['min','Minimum'], ['max','Maximum'], ['step','Step']])
                form.input({lbl:label, type:'number', value:'^.' + name});
        }
        form.input({lbl:'Zoom', type:'range', min:0.1, max:2, step:0.05, value:'^.scale'});
        form.input({lbl:'Layer', type:'number', min:-10, max:10, step:1, value:'^.layer'});
        editor.SET('.current', key);
        editor.SET('.tab', 'properties');
        editor.SET('.paletteOpen', true);
    }

    updateOptions(node, {key}) {
        const options = (node.GET('.optionText') || '').split(/\r?\n/).map(text => text.trim()).filter(Boolean);
        if (!options.length || new Set(options).size !== options.length) {
            node.SET('.optionError', 'Enter one distinct option per line.');
            return;
        }
        const select = node.builder.nodeById('formOption_' + key);
        const previous = node.GET('.value');
        select.staticValue.clear();
        for (const option of options) select.option(option, {value:option});
        node.SET('.value', options.includes(previous) ? previous : options[0]);
        node.SET('.optionError', '');
    }

    configureField(node, {kind, title, placement}) {
        const sequence = (node.GET('.sequence') || 0) + 1;
        const inputType = ['date', 'datetime-local', 'number'].includes(kind) ? kind : kind === 'range' ? 'number' : 'text';
        node.SET('.draft', new Bag({kind, label:title, name:'field_' + sequence, inputType,
            initial:kind === 'range' ? 50 : null, checked:false, options:'', min:0, max:100, step:1}));
        if (placement) {
            node.SET('.draft.left', placement.left);
            node.SET('.draft.top', placement.top);
        }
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
        const layout = node.GET('.layout');
        for (const row of layout.getNodes()) row.staticValue.setItem('selected', false);
        const left = draft.getItem('left') ?? 16 + (index % 3) * 252;
        const top = draft.getItem('top') ?? 16 + (Math.floor(index / 3) % 12) * 88;
        node.SET('.layout.' + key, new Bag({left:Math.max(0, Math.min(left, 794 - 232)),
            top:Math.max(0, Math.min(top, 1123 - 72)),
            width:232, height:72, layer:Math.min(index, 10), selected:true, rotation:0, scale:1, caption:label, value, ...limits}));
        const tray = node.builder.nodeById('formSheet');
        const card = tray.div({node_label:key, lbl:'^.caption', datapath:'.layout.' + key, closable:true, minWidth:110, minHeight:54});
        const binding = {value:'^.value', aria_label:'^.caption', width:kind === 'checkbox' ? 'auto' : '100%'};
        if (kind === 'select') {
            card.SET('.optionText', options.join('\n'));
            const select = card.select({...binding, nodeId:'formOption_' + key});
            for (const option of options) select.option(option, {value:option});
        } else {
            card.input({...binding, type:kind, ...(kind === 'range' ? {min:'^.min', max:'^.max', step:'^.step'} : {})});
        }
        card.dataController({func:'inspectField', selected:'^.selected', key, kind, _init:true});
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

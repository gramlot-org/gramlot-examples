import {Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {

    main(root) {
        const pane = root.div({class: 'example-page stack'});
        const customer = pane.section({datapath: 'customer', class: 'card stack'});
        customer.textbox({lbl: 'Customer name', value: '^.name', live: true, id: 'customer-name'});
        customer.p('^.name', {id: 'customer-preview', color: '^ui.accent'});
        customer.p('^.city', {id: 'customer-city'});
        pane.colorpicker({lbl: 'Accent', value: '^ui.accent', default: '#2563eb', id: 'accent'});
        const draft = pane.section({datapath: 'draft', class: 'card stack'});
        draft.h2('Try an empty form');
        const fields = draft.formlet({col_min_width: '14rem'});
        fields.textbox({lbl: 'Draft name', value: '^.name', default: '', live: true, id: 'draft-name'});
        fields.textbox({lbl: 'Draft city', value: '^.city', default: '', live: true, id: 'draft-city'});
        const actions = draft.menu({presentation: 'bar'});
        actions.menuline({caption: 'Play · fill sample', id: 'fill-sample', action: 'playSample'});
        actions.menuline({caption: 'Clear draft', id: 'clear-draft', action: 'clearSample'});
        draft.dataController({
            script: "this.SET('.city', sample.getItem('city')); this.SET('ui.playSample', null);",
            sample: '^ui.playSample', _if: 'sample', _delay: 300});
        draft.p('^.name', {id: 'draft-preview'});
    }
}

export class Logic {
    playSample(node) {
        const sample = node.GET('customer').deepcopy();
        const draft = sample.deepcopy();
        draft.setItem('city', '');
        node.SET('.', draft);
        node.SET('ui.playSample', sample);
    }

    clearSample(node) {
        node.SET('ui.playSample', null);
        node.SET('.', null);
    }
}

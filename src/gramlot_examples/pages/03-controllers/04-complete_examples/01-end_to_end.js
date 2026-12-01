import {Page as BasePage} from '@gramlot/gramlot/page';

/** The endpoint refuses an order without items; the class name reaches the page as error.remoteName. */
class EmptyOrder extends Error {
    name = 'EmptyOrder';
}

export class Page extends BasePage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'story'});
        pane.h1('^.settings.caption', {id: 'caption'});
        pane.h2('1. Calculate locally');
        const work = pane.formlet({col_min_width: "22rem"});
        this.order_fields(work);
        this.local_result(work);
        this.freeze_exercise(pane);
        this.server_quote(pane);

    }

    order_fields(pane) {

        const form = pane.formlet({class: "card", nodeId: "form"});
        form.textbox({lbl: "Caption", id: "caption-field", live: "^.live", default: "A first caption", value: "^.settings.caption"});
        form.checkbox({label: "Live editing", default: false, id: "live", value: "^.live"});
        form.numberTextBox({lbl: "Quantity", min: 0, dtype: "L", id: "quantity", default: 2, value: "^.quantity"});
        form.radioButton({label: "Small", group: "size", id: "small", value: "^.size.small"});
        form.radioButton({label: "Large", group: "size", id: "large", value: "^.size.large"});
        form.checkbox({label: "Gift wrap", id: "gift", value: "^.gift"});
    }

    local_result(pane) {
        const result = pane.section({class: 'card stack'});
        result.p('^.total', {id: 'total', mask: 'Local total: {}'});
        // Optional: the same local total also drives an SVG projection.
        const drawing = result.svg({viewBox: '0 0 200 200', role: 'img', aria_label: 'Total as a circle', class: 'example-art order-preview'});
        drawing.circle({cx: 100, cy: 100, r: '^.radius', fill: '^.color', id: 'circle'});
        result.button('Press, also with Shift', {id: 'press'}).dataController({func: 'press'});
        result.p('^.presses', {id: 'presses'});
        result.p('^.modifiers', {id: 'modifiers', class: 'muted'});

        pane.dataFormula({result_path: '.total', formula: 'quantity * (large ? 3 : 1) + (gift ? 5 : 0)', quantity: '^.quantity',
            large: '^.size.large', gift: '^.gift', _init: true});
        pane.dataFormula({result_path: '.radius', formula: 'Math.min(20 + total * 4, 90)', total: '^.total', _init: true});
        pane.dataController({func: 'paint', total: '^.total', _init: true});
    }

    freeze_exercise(pane) {
        const later = pane.section({class: 'card stack', nodeId: 'later'});
        later.h2('2. Pause presentation updates');
        const notes = later.ul({nodeId: 'notes', id: 'notes'});
        for (const text of ['This branch can be frozen', 'This note can be removed under freeze']) notes.li(text);
        const actions = later.menu({presentation: 'bar'});
        for (const [label, method] of [['Freeze', 'freeze'], ['Remove a note', 'removeNote'], ['Thaw', 'thaw']]) {
            actions.menuline({caption: label, id: method, action: method});
        }
    }

    server_quote(pane) {
        // Return here after c09/c11: the original local stage above remains independent.
        const quotes = pane.section({class: 'card stack'});
        quotes.h2('3. Request a server quote');
        quotes.button('Request quote', {type: 'button', id: 'request-quote'}).dataRpc({
            method: 'quote', result_path: '.quote', quantity: '=.quantity',
            large: '=.size.large', gift: '=.gift',
            _onResult: "this.SET('.quote_error', null)",
            _onError: "this.SET('.quote_error', error.code + ': ' + error.message)"});
        const facts = quotes.formlet({columns: 2, col_min_width: '12rem'});
        for (const [label, key, elementId] of [['Server quote', 'quote', 'quote'],
            ['Request error', 'quote_error', 'quote-error']]) {
            facts.div(`^.${key}`, {lbl: label, id: elementId});
        }
    }


    quote({quantity, large, gift}) {
        if (quantity == null || quantity < 1) throw new EmptyOrder('Choose at least one item');
        return quantity * (large ? 3 : 1) + (gift ? 5 : 0);
    }
}
Page.registerEndpoint('quote');

/** Logic of 08_end_to_end.py and 08_end_to_end.js: the named logic of the story. */
export class Logic {
    sourceNode(nodeId) {
        return this.page.src.builder.nodeById(nodeId);
    }

    /** Controller of the total: the circle turns red above 10. */
    paint(node, kwargs) {
        node.SET('.color', kwargs.total > 10 ? '#b13d48' : '#23745b');
    }

    /** The button's nested controller: one call per click, with its counter and modifiers. */
    press(node, kwargs) {
        node.SET('.presses', `Pressed ${kwargs.button_counter} times`);
        node.SET('.modifiers', kwargs.button_shift ? 'with Shift' : 'without modifiers');
    }

    freeze() {
        this.page.src.renderer.freeze(this.sourceNode('later'));
    }

    removeNote() {
        const notes = this.sourceNode('notes').value;
        const last = notes.getNodes().at(-1);
        if (last) notes.popNode(last.label);
    }

    thaw() {
        this.page.src.renderer.unfreeze(this.sourceNode('later'));
    }
}

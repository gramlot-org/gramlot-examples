import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'events'});

        const clicks = pane.section({class: 'card stack', id: 'click-area',
            connect_onclick: "this.SET('.clicked', event.target.id || event.target.localName)"});
        clicks.h2('connect_onclick on a section');
        const chips = clicks.div({class: 'actions event-chips'});
        for (const name of ['red', 'green', 'blue']) chips.span(name, {id: `chip-${name}`, class: 'status'});
        clicks.p('^.clicked', {id: 'clicked', class: 'muted'});

        const typing = pane.section({class: 'card stack'});
        typing.h2('connect_oninput and connect_onkeydown');
        typing.html_label('Type here', {for: 'typing'});
        typing.input({id: 'typing', connect_oninput: "this.SET('.length', event.target.value.length)",
            connect_onkeydown: "this.SET('.key', event.key)"});
        const facts = typing.formlet({columns: 2, col_min_width: '12rem'});
        for (const [label, key] of [['Length', 'length'], ['Last key', 'key']]) {
            facts.div(`^.${key}`, {lbl: label, id: key});
        }

        const hover = pane.section({class: 'card stack'});
        hover.h2('connect_onmouseover and connect_onmouseout');
        hover.div('Move the pointer over this box', {id: 'hover-box', class: '^.hover_class',
            connect_onmouseover: "this.SET('.hover_class', 'card status status--success')",
            connect_onmouseout: "this.SET('.hover_class', 'card')"});

    }
}

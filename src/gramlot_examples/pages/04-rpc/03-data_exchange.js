import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'exchange'});
        const form = pane.formlet({class: "card", col_min_width: "14rem", datapath: ".record"});
        form.textbox({lbl: "Name", id: "name", value: "^.name"});
        form.numberTextBox({lbl: "Seats", id: "seats", dtype: "L", value: "^.seats"});
        form.checkbox({label: "Confirmed", id: "confirmed", value: "^.confirmed"});
        const actions = pane.menu({presentation: 'bar'});
        for (const [label, method] of [['Inspect types', 'inspect'], ['Save TYTX', 'save'],
            ['Restore TYTX', 'restore'], ['Export JSON', 'exportJson'], ['Export XML', 'exportXml'],
            ['Preview email text', 'previewMail']]) {
            actions.menuline({caption: label, id: method, action: method});
        }
        pane.p('^.status', {id: 'status'});
        pane.pre('^.types', {id: 'types'});
        pane.pre('^.mail', {id: 'mail'});
    }
}

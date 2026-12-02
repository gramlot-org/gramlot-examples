import {Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {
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

export class Logic {
    inspect(node) {
        const record = node.GET('.record');
        node.SET('.types', `name: ${typeof record.getItem('name')}
seats: ${typeof record.getItem('seats')}
confirmed: ${typeof record.getItem('confirmed')}
note: ${record.getItem('note') === null ? 'null' : typeof record.getItem('note')}
city: ${record.getItem('address.city')}`);
    }
    save(node) { this.page.utl.inout.save('exchange.record', 'registration.tytx.json'); node.SET('.status', 'TYTX download requested'); }
    async restore(node) {
        try {
            await this.page.utl.inout.restore('exchange.record');
            this.inspect(node); node.SET('.status', 'Restored typed Data');
        } catch (error) { node.SET('.status', error.message); }
    }
    exportJson() { this.page.utl.inout.download('exchange.record', 'registration.json', 'json'); }
    exportXml() { this.page.utl.inout.download('exchange.record', 'registration.xml', 'xml'); }
    previewMail(node) { node.SET('.mail', this.page.utl.inout.mailText('exchange.record')); }
}

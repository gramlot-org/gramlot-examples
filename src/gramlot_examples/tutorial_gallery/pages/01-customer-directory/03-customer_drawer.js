import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const frame = root.framePane({datapath: 'customer', height: '22rem'});
        const commands = frame.menu({region: 'top', presentation: 'bar', aria_label: 'Customer commands'});
        commands.menuline({caption: 'Use shipping for billing', icon: 'copy', action: "this.SET('.billing.city', this.GET('.shipping.city'))"});

        const layout = frame.center.borderContainer({height: '100%'});
        const editor = layout.contentPane({region: 'center'}).formlet({columns: 1});
        editor.textbox({lbl: 'Customer name', value: '^.name', default: 'Ada', live: true});
        editor.textbox({lbl: 'Shipping city', value: '^.shipping.city', default: 'Rome', live: true});

        const summary = layout.contentPane({region: 'bottom', height: '9rem', drawer: true, drawer_label: 'Summary'});
        const facts = summary.formlet({columns: 1});
        facts.div('^.name', {lbl: 'Customer'});
        facts.div('^.shipping.city', {lbl: 'Ship to'});
        facts.div('^.billing.city', {lbl: 'Bill to'});
    }
}

import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

const SHOW_ERROR = "this.SET('.error', error.code + ': ' + error.message)";

/** The endpoint refuses the reservation; the class name reaches the page as error.remoteName. */
class OutOfStock extends Error {
    name = 'OutOfStock';
}

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'stock'});

        const calls = pane.section({class: 'card stack'});
        calls.h2('A dataRpc nested in the button');
        const reserve = calls.button('Reserve the item', {id: 'reserve'});
        reserve.dataRpc({method: 'reserve', result_path: '.reserved', item: '=.item', _onError: SHOW_ERROR});
        const cancel = calls.button('Cancel the order (auth)', {id: 'cancel'});
        cancel.dataRpc({method: 'cancel', result_path: '.reserved', item: '=.item', _onError: SHOW_ERROR});
        const facts = calls.formlet({columns: 2, col_min_width: '12rem'});
        for (const [label, key] of [['Item', 'item'], ['Reserved', 'reserved'], ['Error', 'error']]) {
            facts.div(`^.${key}`, {lbl: label, id: key});
        }

        const auth = pane.section({class: 'card stack'});
        auth.h2('Authorization and visibility');
        auth.p('Source-auth marker', {auth: 'admin', id: 'protected-source'});
        auth.p('Hidden marker is still delivered', {hidden: true, id: 'hidden-source'});

    }

    reserve({item}) { throw new OutOfStock(`${item} is out of stock`); }

    cancel({item}) { return false; }
}
Page.registerEndpoint('reserve');
Page.registerEndpoint('cancel', {auth: 'admin'});

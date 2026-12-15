import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static locale = 'it-IT';
    static timeZone = 'Europe/Rome';

    main(root) {
        const main_content = root.main({class: 'example-page stack', datapath: 'transforms'});
        const sizes = main_content.groupBox({lbl: '1. A number becomes a CSS length'});
        sizes.numberTextBox({lbl: 'Width in pixels', id: 'width-input', value: '^.width', live: true});
        sizes.div('Width', {id: 'width-preview', width: '^.width:{}px', background_color: '#456bc4', color: 'white'});
        const state = main_content.groupBox({lbl: '2. A boolean becomes another boolean'});
        state.checkbox({lbl: 'Draft: allow editing', id: 'draft-input', value: '^.draft'});
        state.textbox({lbl: 'Name', id: 'name-input', value: '^.name', readonly: '^.draft:=!{}'});
        const display = main_content.groupBox({lbl: '3. Format a number, then wrap the text'});
        display.numberTextBox({lbl: 'Amount', id: 'amount-input', value: '^.amount', live: true});
        display.p('^.amount', {id: 'amount-display', format: '0.00', mask: 'Total: {} €'});
        display.p('Amount tooltip', {id:'amount-title', title:"^.amount:=_F({}, {pattern: '0.00', mask: '{} €'})"});
    }
}

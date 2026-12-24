import {Bag} from '@gramlot/gramlot';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const demo = root.main({class:'example-page stack', datapath:'supplies'});
        demo.menu({presentation:'bar', slots:'heading,*,languageSelector', heading_text:'Packing list'});
        demo.p('Choose a preset, search for a product or double-click a row to edit it.');
        demo.dataSetter({destination_path:'.rows', value:new Bag({
            pens:new Bag({product:'Pens', quantity:12}),
            pads:new Bag({product:'Pads', quantity:1}),
        })});
        const frame = demo.frameGrid({storepath:'.rows', rowMode:'values', selectionMode:'multi',
            height:'19rem', toolbar:'addrow,duprow,delrow,|,*,searchOn',
            addrow_defaults:[['Single pad', {product:'Pads', quantity:1}],
                             ['Box of pens', {product:'Pens', quantity:12}]]});
        const columns = frame.grid.struct();
        columns.column({field:'product', name:'Product'});
        columns.column({field:'quantity', name:'Quantity', dtype:'L', edit:true});
        const form = frame.grid.linkedForm({frameCode:'packing', store:'memory', identifier:'nodelabel', datapath:'.detail',
            attachTo:demo, dialog_title:'Packing item', dialog_width:'30rem', dialog_height:'16rem',
            toolbar:'navigation,*,semaphore,|,formcommands,locker'});
        const fields = form.record.formlet({columns:2, margin:'1rem', gap:'1rem'});
        fields.textbox({lbl:'Product', value:'^.product', validate_notnull:true});
        fields.numberTextBox({lbl:'Quantity', dtype:'L', value:'^.quantity'});
    }

    slot_heading(bar, {text}) {
        bar.menuline({group:true}).strong(text);
    }
}

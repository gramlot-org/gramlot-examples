import {Bag} from '@gramlot/gramlot';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const tabs = root.tabContainer({height:'min(670px, 94vh)', width:'100%'});
        for (const [code,title] of [['draft','New invoice'], ['existing','Invoice 104'],
            ['locked','Read only'], ['repeat','Allow repeats']]) {
            this.invoice(tabs.contentPane({title, datapath:code, padding:'10px'}), code);
        }
    }

    invoice(pane, code) {
        const catalog = new Bag();
        for (const [id, description, unit_price, vat_rate] of [
            ['P01','Desk lamp',45,22], ['P02','Desk chair',120,10],
            ['P03','Oak desk',350,22], ['P04','Notebook',5,4],
            ['P05','Pen set',12,22], ['P06','Bookcase',180,10], ['P07','Retired shelf',70,22]
        ]) {
            catalog.setItem(id, null, {id, description, unit_price, vat_rate, status:id === 'P07' ? 'retired' : 'active'});
        }
        pane.dataSetter({destination_path:'.lines.products', value:catalog});
        pane.dataSetter({destination_path:'.lines.rows', value:new Bag()});
        const locked = code === 'locked';
        pane.h2(code === 'existing' ? 'Invoice 104::[en]' : 'Invoice · Studio Nord::[en]');
        pane.p(locked ? 'This invoice is read only.::[en]' :
            'Select products with Pick records. Double-click a quantity to edit it.::[en]');
        const form = pane.div({form:true, _workspace:true, datapath:'.lines',
            selfsubscribe_formStatus:"this.SET('#WORKSPACE.canSave',p_0.canSave)"});
        const frame = form.frameGrid({storepath:'.rows', rowMode:'values', height:'min(340px, 46vh)',
            toolbar:locked ? 'picker' : 'picker,delrow', picker:'product_id', picker_storepath:'.products',
            picker_identifier:'id', picker_columns:'id,description,unit_price,vat_rate',
            picker_searchOn:'id,description', picker_nodup:code !== 'repeat',
            picker_filter:{columns:['status'], dtype:'T', value:'^active$'},
            picker_mapping:{description:'description'}, picker_defaults:{}, footer:'Totals::[en]'});
        frame.toolbar.value.getNode('picker').setAttr({disabled:locked});
        const s = frame.grid.struct();
        s.column({field:'product_id', name:'Code', width:'75px'});
        s.column({field:'description', name:'Product', width:'150px'});
        s.column({field:'quantity', name:'Qty', width:'72px', dtype:'L', edit:{validate_min:1}, editDisabled:locked});
        s.column({field:'unit_price', name:'Unit price', width:'105px', dtype:'N', format:'0.00'});
        s.column({field:'vat_rate', name:'VAT %', width:'78px', dtype:'L'});
        for (const [field,name,formula] of [['net','Net','quantity * unit_price'],
            ['vat','VAT','net * vat_rate / 100'], ['gross','Gross','net + vat']]) {
            s.column({field, name, width:'105px', dtype:'N', calculated:true, formula,
                format:'0.00', totalize:true, footer_format:'0.00'});
        }
        form.dataController({func:'loadInvoice', code, _onBuilt:true});
        form.dataController({func:'priceLines', rows:'^.rows', catalog:'=.products', _delay:1});
        const summary = form.div({display:'flex', flex_wrap:'wrap', gap:'12px', margin_top:'8px'});
        for (const [field,label] of [['net','Net'], ['vat','VAT'], ['gross','Gross']]) {
            summary.span('^.totalize.'+field, {lbl:label+'::[en]', dtype:'N', format:'0.00', font_weight:'600'});
        }
        if (!locked) {
            const actions = form.div({display:'flex', gap:'8px', margin_top:'10px'});
            actions.button('Save', {action:'saveInvoice', invoiceCode:code, disabled:'^#WORKSPACE.canSave:=!{}'});
            actions.button('Discard', {action:'discardInvoice'});
        }
        pane.p('Test data only · prices in EUR::[en]');
    }
}

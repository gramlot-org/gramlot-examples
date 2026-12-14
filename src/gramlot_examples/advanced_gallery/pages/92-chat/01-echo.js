import {Bag, ChatPageStore, ChatPane} from '@gramlot/gramlot/page';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const ui = new ChatPane(root, {datapath:'chat', height:'100dvh', id:'base-chat'});
        ui.frame.top.setAttr({height:'44px'});
        const top = ui.frame.top.menu({presentation:'bar', aria_label:'Conversation commands'});
        top.menuline({group:true}).strong('Gramlot chat');
        top.spacer({flex:1});
        top.menuline({group:true}).button('New conversation', {disabled:'^.pending'})
            .dataController({func:'chatReset', chat_id:'main'});
        ui.composer.top.setAttr({height:'26px'});
        ui.composer.top.div('Echo server · Use “Source example” for an interactive reply', {padding:'4px 16px', font_size:'13px'});
        ui.toolbar.button('Source example', {disabled:'^.pending'}).dataController({func:'sendExample', chat_id:'main'});
        ui.toolbar.span('No API keys · Source + PageStore + WebSocket', {font_size:'12px', opacity:0.7});
    }
}

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

export class PageStore extends ChatPageStore {
    async processMessage(text, {feedback}) {
        await feedback('Processing your ' + [...text].length + ' character message…');
        await pause(600);  // Demo pacing makes replacement feedback visible.
        if (text.trim() !== '/source') {
            await feedback('Writing the reply…');
            let reply = '';
            for (const word of text.split(' ')) {
                // Each part replaces the content of the assistant message, as a model does while it writes.
                reply = reply ? reply + ' ' + word : word;
                await this.runSync(() => this.replyNode.setValue(reply));
                await pause(150);
            }
            return text;
        }
        await feedback('Building the order panel…');
        await pause(600);
        const builder = this.sourceBuilder();
        const panel = builder.root.div({class:'order-panel', datapath:'.order'});
        panel.dataSetter({destination_path:'.confirmed', value:false});
        panel.dataSetter({destination_path:'.vat', value:22});
        panel.dataSetter({destination_path:'.customer.shipping', value:'standard'});
        panel.dataSetter({destination_path:'.items.rows', value:new Bag({
            r1:new Bag({product:'Notebook', quantity:2, price:4.5}),
            r2:new Bag({product:'Pen', quantity:10, price:1.2}),
            r3:new Bag({product:'Folder', quantity:3, price:2.75}),
        })});
        const tabs = panel.tabContainer({height:'320px'});
        this.customerTab(tabs.contentPane({node_label:'customer', title:'Customer', padding:'12px'}));
        this.itemsTab(tabs.contentPane({node_label:'items', title:'Items'}));
        this.summaryTab(tabs.contentPane({node_label:'summary', title:'Summary', padding:'12px'}));
        return builder.source;
    }

    customerTab(pane) {
        const form = pane.formlet({col_min_width:'12rem'});
        const disabled = '^.confirmed';
        form.textbox({value:'^.customer.name', lbl:'Name', validate_notnull:true,
            validate_notnull_error:'The name is required.', disabled});
        form.textbox({value:'^.customer.email', lbl:'Email', validate_email:true, disabled});
        form.dateTextBox({value:'^.customer.delivery', lbl:'Delivery date', disabled});
        form.filteringSelect({value:'^.customer.shipping', lbl:'Shipping', disabled,
            values:'standard:Standard,express:Express,pickup:Pickup'});
        form.textBoxArea({value:'^.customer.notes', lbl:'Notes', rows:2, disabled});
    }

    itemsTab(pane) {
        const frame = pane.frameGrid({datapath:'.items', storepath:'.rows', rowMode:'values', footer:true,
            selectionMode:'multi', addrow:true, addrow_defaults:{quantity:1, price:0}, delrow:true, height:'270px'});
        const columns = frame.grid.struct();
        columns.column({field:'product', name:'Product', width:'150px', edit:true});
        columns.column({field:'quantity', name:'Qty', dtype:'L', width:'70px', edit:true});
        columns.column({field:'price', name:'Price', dtype:'N', format:'0.00', width:'90px', edit:true});
        columns.column({field:'total', name:'Total', dtype:'N', format:'0.00', width:'100px',
            formula:'quantity * price', calculated:true, totalize:true});
    }

    summaryTab(pane) {
        pane.dataFormula({result_path:'.summary.rows', formula:'rows.getNodes().length', rows:'^.items.rows', _onBuilt:true});
        pane.dataFormula({result_path:'.summary.gross', formula:'Math.round(total * (1 + vat / 100) * 100) / 100',
            total:'^.items.totalize.total', vat:'^.vat', _onBuilt:true});
        const form = pane.formlet({col_min_width:'12rem'});
        form.span('^.customer.name', {lbl:'Customer'});
        form.span('^.summary.rows', {lbl:'Rows'});
        form.span('^.items.totalize.total', {lbl:'Total'});
        form.numberTextBox({value:'^.vat', lbl:'VAT %', disabled:'^.confirmed'});
        form.span('^.summary.gross', {lbl:'Gross'});
        form.span('^.confirmed', {lbl:'Confirmed'});
        pane.button('Confirm', {disabled:'^.confirmed'}).dataController({func:'confirmOrder'});
    }
}

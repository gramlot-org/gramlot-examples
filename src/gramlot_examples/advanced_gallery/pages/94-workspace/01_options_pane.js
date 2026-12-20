import {Bag, IndexPage, OptionsPane} from '@gramlot/gramlot';
import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';

export class Page extends galleryPageClass(IndexPage) {
    static title = 'Repository workspace';
    static navigation = new Bag();
    left = undefined;

    commandBar(frame) {
        for (const [destination_path, value] of Object.entries({
            '.details':false, '.name':'Alex', '.branch':'main', '.server':'git.example.org'
        })) {
            frame.dataSetter({destination_path, value, datapath:Page.datapath});
        }
        frame.top.menu({presentation:'bar', slots:'*,settings,details', datapath:Page.datapath,
            labelPosition:'tooltip', aria_label:'Workspace'});
    }

    slot_settings(bar) {
        bar.menuline({caption:'Settings', icon:'settings', checked:'^.settingsOpen',
            action:'gramlot_index.indexToggleSettings'});
    }

    slot_details(bar) {
        bar.menuline({caption:'Details', icon:'panel-right', checked:'^.details',
            action:"this.SET('.details', !this.GET('.details'))"});
    }

    center(pane) {
        const preview = pane.groupBox({lbl:'Repository profile', margin:'1rem'});
        preview.p('Open Settings to change the profile. Open Details to see the connection.');
        const fields = preview.formlet({columns:1});
        fields.div('^.name', {lbl:'Display name'});
        fields.div('^.branch', {lbl:'Default branch'});
        fields.div('^.model', {lbl:'Model'});
    }

    right(pane) {
        pane.setAttr({width:'14rem', hidden:'^.details:=!{}', padding:'1rem'});
        const details = new OptionsPane(pane, {datapath:'connectionPreview', title:'Connection details'});
        const fields = details.section('connection','Connection').formlet({columns:1});
        fields.div('^index.server', {lbl:'Server'});
        fields.div('^index.proxy', {lbl:'Proxy host'});
        details.section('branch','Branch').div('^index.branch', {lbl:'Default branch'});
    }

    settings(options) {
        options.section('general', 'General').formlet().textbox({
            lbl:'Display name', value:'^.name', live:true});
        options.section('connections', 'Connections').formlet().textbox({
            lbl:'Server', value:'^.server', live:true});
        options.section('connections.proxy', 'Proxy').formlet().textbox({
            lbl:'Proxy host', value:'^.proxy', live:true});
        options.section('llm', 'LLM').formlet().textbox({lbl:'Model', value:'^.model', live:true});
        options.section('repository', 'Repository').formlet().textbox({
            lbl:'Default branch', value:'^.branch', live:true});
    }
}

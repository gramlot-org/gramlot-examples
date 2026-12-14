import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

const STAGES = {idea: 'edit', review: 'search', ready: 'confirm'};

export class Page extends GalleryPage {
    main(root) {
        const content = root.main({datapath:'workspace', class:'example-content stack', max_width:'48rem', padding:'12px'});
        const actions = content.menu({presentation: "bar", aria_label: "Floating window controls"});
        actions.menuline({caption: 'Open floating', action:"this.SET('.open', true)"});
        actions.menuline({caption: 'Background counter', action:"this.SET('.clicks', (this.GET('.clicks') || 0) + 1)"});
        const card = content.groupBox({lbl: 'The page behind the window'});
        card.div("^.clicks", {mask:"Background clicks: {}", role:'status'});
        card.div('^.title', {mask:'Shared title: {}'});
        const window = content.floatingPane({title:'Edit document', open:'^.open', width:'440px', height:'300px',
            movable:true, resizable:true, collapsible:true, maximizable:true});
        window.frame.left.setAttr({width:'44px', background:'var(--gramlot-surface-subtle)', border_right:'1px solid var(--gramlot-border)'});
        const stages = window.frame.left.menu({presentation:'bar', orientation:'vertical', labelPosition:'tooltip', icon_size:20});
        for (const [stage, icon] of Object.entries(STAGES)) {
            const caption = stage[0].toUpperCase() + stage.slice(1);
            stages.menuline({caption, icon,
                checked:`^.stage:={} === '${stage}'`, action:`this.SET('.stage', '${stage}')`});
        }
        const toolbar = window.frame.top.menu({presentation:'bar', padding:'3px 6px', background:'var(--gramlot-surface-subtle)'});
        toolbar.menuline({caption:'Uppercase title', action:"this.SET('.title', this.GET('.title').toUpperCase())"});
        const fields = window.frame.center.formlet({padding:'12px', columns:1, lbl_position:'TL', box_c_width:'100%'});
        fields.textbox({lbl:'Title', value:'^.title', live:true});
        fields.filteringSelect({lbl:'Stage', value:'^.stage', values:'idea:Idea,review:Review,ready:Ready'});
        const footer = window.frame.bottom.menu({presentation:'bar', padding:'3px 6px', background:'var(--gramlot-surface-subtle)'});
        footer.spacer({flex:1});
        footer.menuline({caption:'Done', action:"this.SET('.open', false)"});
    }
}

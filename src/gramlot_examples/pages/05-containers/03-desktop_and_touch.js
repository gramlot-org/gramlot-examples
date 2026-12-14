import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
export class Page extends GalleryPage {
    main(root) {
        const content = root.main({class:'example-page stack',max_width:'760px'});
        const panel = content.framePane({height:'320px',border:'1px solid var(--gramlot-border)',border_radius:'var(--gramlot-radius)',overflow:'hidden'});
        this.toolbar(panel.top); this.fields(panel.center);
        panel.bottom.div('^touch.notice',{role:'status',padding:'6px 12px',default:'Ready',id:'touch-status'});
        const actions = content.menu({presentation: "bar", aria_label: "Window controls"});
        actions.menuline({caption: "Open dialog…", id: "touch-open-dialog", action: "this.SET('touch.dialogOpen', true)"});
        actions.menuline({caption: "Open floating…", id: "touch-open-floating", action: "this.SET('touch.floatingOpen', true)"});
        for(const kind of ['dialog','floatingPane']) {
            const modal=kind==='dialog';
            const window=root[kind]({title:'Document preview',open:modal?'^touch.dialogOpen':'^touch.floatingOpen',width:'480px',height:'360px',movable:true,resizable:true,maximizable:true,id:modal?'touch-dialog':'touch-floating'});
            this.toolbar(window.frame.top);this.fields(window.frame.center);
            const footer=window.frame.bottom.menu({presentation:'bar',padding:'4px 8px',background:'var(--gramlot-surface-subtle)'});
            footer.spacer({flex:1});
            footer.menuline({caption:'Done', action:modal?"this.SET('touch.dialogOpen', false)":"this.SET('touch.floatingOpen', false)"});
        }
    }
    toolbar(parent) {
        const bar=parent.menu({presentation:'bar',icon_size:20,padding:'3px 6px',background:'var(--gramlot-surface-subtle)',border_bottom:'1px solid var(--gramlot-border)'});
        bar.menuline({caption:'Preview',icon:"eye", action:"this.SET('touch.notice', 'Preview requested')"});
        bar.spacer({flex:1});
        const menu=bar.menuline({caption:'Document'}).menu();
        menu.menuline({caption:'Save draft',icon:"save", action:"this.SET('touch.notice', 'Draft kept in local Data')"});
        menu.menuline('-');
        const submenu=menu.menuline({caption:'Export'}).menu();
        submenu.menuline({caption:'PDF',disabled:true});
        submenu.menuline({caption:'Text preview', action:"this.SET('touch.notice', 'Text preview requested')"});
    }
    fields(pane) {
        pane.setAttr({padding:'12px',overflow:'auto'});
        const fields=pane.formlet({columns:1,lbl_position:'TL',box_c_width:'100%',gap:'10px'});
        fields.textbox({lbl:'Title',value:'^touch.title',placeholder:'Enter a document title'});
        fields.filteringSelect({lbl:'Visibility',value:'^touch.visibility',values:'private:Private,team:Team',default:'private'});
        fields.checkbox({lbl:'Options',label:'Show details',value:'^touch.details',default:true});
    }
}

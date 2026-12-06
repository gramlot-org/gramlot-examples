import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const frame = root.framePane({datapath:'preview', height:'18rem', max_width:'40rem'});
        const bar = frame.top.menu({presentation:'bar', aria_label:'Customer commands'});
        bar.menuline({caption:'Save locally', icon:'save', disabled:'^.locked',
            action:"this.SET('.saved', this.GET('.name'))"});
        const fields = frame.center.formlet({columns:1});
        fields.textbox({value:'^.name', lbl:'Customer', live:true, id:'theme-name'});
        fields.checkbox({value:'^.locked', lbl:'Disable Save'});
        fields.div('^.saved', {lbl:'Last saved name', id:'theme-saved'});
    }
}

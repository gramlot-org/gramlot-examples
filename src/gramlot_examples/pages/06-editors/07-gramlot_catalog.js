import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static devices = ['desktop', 'tablet', 'phone'];

    main(root) {
        const main_content = root.main({datapath:'explorer', padding:'1rem'});
        main_content.button({icon:'palette', icon_color:'var(--gramlot-ink)', title:'Open catalog', aria_label:'Open catalog',
            action:"this.SET('.open', true)"});
        const window = main_content.floatingPane({title:'Catalog', open:'^.open', width:'min(840px, 94vw)',
            height:'min(560px, 80dvh)', closable:true, movable:true, resizable:true});
        const center = window.frame.center;
        center.setAttr({min_width:0, min_height:0, padding:0, overflow:'hidden'});
        const catalog = center.gramlotCatalog({datapath:'.catalog', width:'100%', height:'100%'});
        catalog.dataSetter({destination_path:'.components.selectedPath', value:'buttons.button'});
    }
}

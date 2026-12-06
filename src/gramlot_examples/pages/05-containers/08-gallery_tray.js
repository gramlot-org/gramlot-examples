import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
import catalog from '../../catalog.json' with {type:'json'};

const EXCLUDED = new Set(['gallery-tray', 'l08']);

export class Page extends GalleryPage {
    static devices = ['desktop', 'tablet', 'phone'];
    static galleryUrls = Object.fromEntries(catalog.families.flatMap(family =>
        family.examples.map(demo => [demo.key, `../${family.folder}/${demo.folder}`])));

    main(root) {
        const main_content = root.main({datapath:'galleryTray', class:'example-page stack',
            padding:'12px', max_width:'none', width:'100%'});
        // Catalogue titles and host-specific URLs are generated, not sample records.
        main_content.dataSetter({destination_path:'.examples', value:Object.fromEntries(catalog.families.flatMap(family =>
            family.examples.filter(demo => !EXCLUDED.has(demo.key)).map(demo =>
                [demo.key, {title:demo.title, url:this.constructor.galleryUrls[demo.key]}])))});
        const frame = main_content.framePane({height:'max(660px, calc(100dvh - 100px))',
            border:'1px solid var(--gramlot-border)', border_radius:'8px'});
        main_content.dataFormula({result_path:'.count', formula:'layout.getNodes().length', layout:'^.layout', _init:true});
        examplePicker(frame.top);
        frame.center.setAttr({overflow:'auto'});
        frame.center.trayPane({nodeId:'galleryTray', id:'gallery-tray', storepath:'.layout',
            min_width:'1100px', height:'100%', min_height:'700px', background:'var(--gramlot-surface-subtle)'});
    }
}

function examplePicker(region) {
    const bar = region.menu({presentation:'bar', height:'42px', border_bottom:'1px solid var(--gramlot-border)'});
    const tools = bar.contentPane({display:'flex', align_items:'center', gap:'8px', padding:'0 8px'});
    const picker = tools.select({id:'tray-example', value:'^.choice', default:'', lbl:'Example', width:'min(440px, 55vw)'});
    picker.option('Choose an example…', {value:''});
    for (const family of catalog.families) {
        const group = picker.optgroup({label:family.title});
        for (const demo of family.examples) if (!EXCLUDED.has(demo.key)) group.option(demo.title, {value:demo.key});
    }
    tools.button('Add', {id:'tray-add', disabled:'^.choice:=!{}'}).dataController({func:'addExample'});
    bar.spacer({flex:1});
    bar.contentPane().span('^.count', {mask:'{} cards', padding:'0 10px'});
}

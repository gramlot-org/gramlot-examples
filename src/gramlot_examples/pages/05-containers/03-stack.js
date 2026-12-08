import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
import catalog from '../../catalog.json' with { type: 'json' };

export class Page extends GalleryPage {
    // Integrations supply public URLs; direct filesystem pages use sibling paths.
    static galleryUrls = Object.fromEntries(
        catalog.families.flatMap((family) => family.examples.map((demo) => [demo.key, `../${family.folder}/${demo.folder}`])),
    );
    static devices = ['desktop', 'tablet', 'phone'];

    main(root) {
        const demos = catalog.families.flatMap(family => family.examples).filter(demo => demo.key !== 'l08');
        const main_content = root.main({class:'example-page stack', datapath:'stackDemo'});
        for (const [key, value] of [['active', demos[0].key], ['activeCaption', demos[0].title]]) {
            main_content.dataSetter({destination_path:`.${key}`, value});
        }
        main_content.dataController({
            script:"this.SET('.active', keys[panel]); this.SET('.activeCaption', titles[panel]);",
            panel:'^.panel', keys:demos.map(demo => demo.key), titles:demos.map(demo => demo.title), _delay:350,
        });
        main_content.p(`Use the slider to choose among ${demos.length} demos. Pause briefly to open your choice in the single central view.`);
        const border = main_content.borderContainer({id:'carousel-layout', height:'min(76vh, 680px)', min_height:'320px',
            rounded:6, border:'1px solid var(--gramlot-border-control, #aaa)'});
        const controls = border.contentPane({region:'top', height:'76px', padding:'6px 12px',
            border_bottom:'1px solid var(--gramlot-border, #ccc)', background:'var(--gramlot-surface-subtle, #eef1f5)'});
        controls.strong('^.activeCaption', {id:'stack-active-title', display:'block', margin_bottom:'4px'});
        controls.horizontalSlider({id:'stack-panel', value:'^.panel', default:0,
            lbl:`Demo index (0–${demos.length - 1})`, lbl_position:'L',
            min:0, max:demos.length - 1, step:1, live:true, width:'100%', min_width:0});
        const center = border.contentPane({region:'center', background:'var(--gramlot-surface, #fff)'});
        const full = center.stackContainer({id:'stack-full', selectedPage:'^.active', height:'100%'});
        for (const demo of demos) {
            full.contentPane({pageName:demo.key}).iframe({id:`live-${demo.key}`, src:this.constructor.galleryUrls[demo.key],
                src_wrapper:'data', title:demo.title, width:'100%', height:'100%', border:0, display:'block'});
        }
    }
}

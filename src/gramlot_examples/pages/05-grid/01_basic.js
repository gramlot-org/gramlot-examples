import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const main_content = root.main({datapath:'sample', padding:'16px'});
        const g = main_content.grid({id:"grid-01", storepath:".rows", rowMode:"values", height:"340px"});
        const s = g.struct();
        s.column({field:"code", name:"Code", width:"90px"});
        s.column({field:"description", name:"Description", width:"240px"});
        s.column({field:"quantity", name:"Quantity", dtype:"L", width:"105px"});
    }
}

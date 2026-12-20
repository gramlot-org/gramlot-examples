import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const line = root.div({display:"flex", flex_wrap:"wrap", gap:"1rem"});
        for (const name of ["North", "Central", "South"]) {
            line.div(name, {flex:"1 1 12rem", padding:"1rem", background:"whitesmoke", color: "black"});
        }
    }
}

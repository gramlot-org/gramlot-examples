import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        root.filteringSelect({lbl:"Direction", values:"row:Row,column:Column", value:"^axis", default:"row"});
        const line = root.div({display:"flex", flex_direction:"^axis", align_items:"center", gap:"1rem"});
        line.strong("Title");
        line.span("Description");
    }
}

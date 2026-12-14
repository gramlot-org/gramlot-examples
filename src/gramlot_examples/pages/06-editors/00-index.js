import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
export class Page extends GalleryPage {
    static title = "Editors";
    main(root) {
        const pane = root.main({class:'example-page stack',padding:'24px'});
        pane.h1(this.constructor.title);
        pane.p("Edit a whole document rather than a single field: source code, HTML, Markdown and Typst. Compare source editing, preview and rich text while keeping one shared draft.");
        pane.p("Open Tools for the Live Source playground and visual editor.");
    }
}

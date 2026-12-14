import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Base component reference';

    main(root) {
        const pane = root.main({padding:'24px', class:'gallery-directory-page'});
        pane.h1(this.constructor.title);
        pane.p('Choose a component to look up its variants. Open Buttons to compare a command, a toggle and a dropdown; open Drawers to see what happens to a field when its panel closes. Use Tutorial for a guided first application.');
        pane.a('Run the gallery locally', {href:'https://github.com/gramlot-org/gramlot-examples#run-the-gallery-locally'});
    }
}

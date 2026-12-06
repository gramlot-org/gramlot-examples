import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        root.input({value: '^example.name', lbl: 'Name'});
        root.div('^example.name', {lbl: 'Your name', lbl_variant: 'card',
            font_size: '24px', text_align: 'center'});
    }
}

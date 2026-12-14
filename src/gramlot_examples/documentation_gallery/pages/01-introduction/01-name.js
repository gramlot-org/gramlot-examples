import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const pane = root.div({class: 'one-value', datapath: 'example'});
        pane.input({value: '^.name', lbl: 'Name'});
        pane.div('^.name', {lbl: 'Your name', lbl_variant: 'card',
            font_size: '24px', text_align: 'center'});
    }
}

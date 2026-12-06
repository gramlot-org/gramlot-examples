import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const form = root.formlet({datapath: 'customer', columns: 1, max_width: '26rem'});
        form.textbox({lbl: 'Customer name', value: '^.name', default: 'Ada', live: true});
        form.div('^.name', {lbl: 'Greeting', mask: 'Hello, {}!'});
    }
}

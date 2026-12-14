import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const fields = root.formlet({datapath:'delivery', columns:1, max_width:'36rem'});
        fields.radioButtonText({value:'^.method', lbl:'Delivery', id:'shipping',
            values:'standard:Standard,express:Express,pickup:Pick up'});
        fields.div('^.method', {lbl:'Delivery code'});
        fields.radioButton({value:'^.box', group:'packaging', label:'Box', lbl:'Packaging', id:'box'});
        fields.radioButton({value:'^.pouch', group:'packaging', label:'Pouch', id:'pouch'});
        fields.div('^.box', {lbl:'Box flag'});
        fields.div('^.pouch', {lbl:'Pouch flag'});
    }
}

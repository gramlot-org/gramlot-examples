import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const fields = root.formlet({datapath:'preferences', columns:1, max_width:'32rem'});
        fields.checkbox({value:'^.newsletter', lbl:'Newsletter', id:'newsletter',
            readonly:'^.readonly', disabled:'^.locked'});
        fields.checkbox({value:'^.newsletter', lbl:'Email updates', mode:'switch',
            id:'newsletter-copy', readonly:'^.readonly', disabled:'^.locked'});
        fields.div('^.newsletter', {lbl:'Stored value'});
        fields.checkbox({value:'^.readonly', lbl:'Read only'});
        fields.checkbox({value:'^.locked', lbl:'Disabled'});
    }
}

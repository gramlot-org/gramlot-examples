import {Bag} from '@gramlot/gramlot';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        root.dataRemote({destination_path:'options.documents.catalog', method:'catalog_children', cacheTime:-1});
        root.checkBoxText({values:'^options', value:'^selected', hierarchical:true, eagerCheck:true,
            popup:true, lbl:'Documents', id:'hierarchy'});
        root.button('Clear', {action:"this.SET('selected', null)", id:'clear'});
        root.code('^selected', {id:'selected-paths'});
    }
    catalog_children() { return new Bag({guide:null, reference:null}); }
}
Page.registerEndpoint('catalog_children');

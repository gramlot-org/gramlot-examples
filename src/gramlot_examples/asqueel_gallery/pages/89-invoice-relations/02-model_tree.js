import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';
import {AsqueelRelations, relationTree} from '@gramlot/gramlot-js-server/db/asqueel-relations';

export class Page extends galleryPageClass(AsqueelRelations) {
    static relationRoots = ['invc.customer'];

    main(root) {
        const pane = root.main({class: 'example-page'});
        relationTree(pane, {datapath: 'model', table: 'invc.customer',
            treeAttributes: {id: 'invoice-model-tree'}});
    }
}

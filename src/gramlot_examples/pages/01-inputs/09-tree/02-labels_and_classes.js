import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static devices = ['desktop', 'tablet', 'phone'];
    main(root) {
        const main_content = root.main({class: 'example-page stack', datapath: 'treeStyle'});
        main_content.tree({storepath: '.nodes', labelAttribute: 'caption', hideValues: true, selectedPath: '^.selection', selectedLabelClass: 'caption-selected', id: 'styled-tree', class: 'styled-tree'});
        main_content.code('^.selection', {lbl: 'Selected path', id: 'styled-selection'});
        main_content.button('Rename notes', {id: 'styled-rename', action: "this.SET('.nodes.documents.notes?caption', 'Updated notes')"});
    }
}

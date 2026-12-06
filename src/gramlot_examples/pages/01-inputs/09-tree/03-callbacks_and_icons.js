import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
export class Page extends GalleryPage {
    static devices = ['desktop', 'tablet', 'phone'];
    main(root) {
        const main_content = root.main({class: 'example-page stack', datapath: 'treeLabels'});
        main_content.h2('labelCb: computed text');
        main_content.tree({storepath: '.nodes', hideValues: true, labelCb: 'plainCaption', id: 'text-callback-tree', class: 'callback-tree'});
        main_content.h2('getLabel: explicit text or HTML');
        main_content.tree({storepath: '.nodes', hideValues: true, labelAttribute: 'caption', getLabel: 'richCaption', getIconClass: 'rowIcon', getLabelClass: 'rowClass', selectedLabelClass: 'selected-caption', selectedPath: '^.selection', id: 'rich-callback-tree', class: 'callback-tree'});
        main_content.button('Toggle rich Documents', {id: 'toggle-rich', action: "this.SET('.nodes.documents?rich', !this.GET('.nodes.documents?rich'))"});
        main_content.code('^.selection', {lbl: 'Selected path', id: 'callback-selection'});
    }
}

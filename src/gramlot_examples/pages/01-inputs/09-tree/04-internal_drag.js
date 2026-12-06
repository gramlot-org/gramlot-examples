import {GalleryPage} from '@gramlot/gramlot-examples/gallery';


export class Page extends GalleryPage {
    static devices = ['desktop', 'tablet', 'phone'];
    main(root) {
        const main_content = root.main({class: 'example-page stack', datapath: 'treeDrag'});
        const columns = main_content.div({class: 'drag-columns'});
        const origin = columns.section({class: 'drag-panel'});
        origin.h2('Documents');
        origin.tree({storepath: '.documents', hideValues: true, labelAttribute: 'caption', draggable: true,
            dragTags: 'document', effectAllowed: 'copy', onDrag: 'prepareDocument', onDragEnd: 'dragFinished', id: 'drag-documents'});
        const target = columns.section({class: 'drag-panel'});
        target.h2('Folders');
        target.tree({storepath: '.folders', hideValues: true, labelAttribute: 'caption', dropTargetCb: 'acceptDocument',
            dropTypes: 'app/document', dropTags: 'document', dropEffect: 'copy', onDrop: 'copyDocument', id: 'drop-folders'});
        main_content.p('^.lastDrop', {id: 'last-drop'});
        main_content.p('^.lastEnd', {id: 'last-drag-end'});
    }
}

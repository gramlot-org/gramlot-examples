import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
export class Page extends GalleryPage {
    static title = 'Bag trees';
    main(root) {
        const main_content = root.main({class: 'example-page stack', padding: '24px'});
        main_content.h1('Bag trees');
        main_content.p('A tree always displays a Bag. Open Tree to explore branches, captions, icons, checks and actions in one workspace.');
        main_content.p('Use the tabs to compare browsing, checking a branch, copying a document and acting on a row.');
    }
}

import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
import {triangle} from '../../triangle.js';

export class Page extends GalleryPage {
    main(root) {
        const pane = root.div({datapath: 'example', class: 'triangle-body'});
        triangle(pane, 8, 6, '#3366cc');
    }
}

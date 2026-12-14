import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const drawing = root.svg({viewBox: '0 0 200 100', width: '300', role: 'img', aria_label: 'A circle and a rectangle'});
        drawing.circle({cx: 50, cy: 50, r: 30, fill: 'red'});
        drawing.rect({x: 110, y: 20, width: 60, height: 60, fill: 'navy'});
    }
}

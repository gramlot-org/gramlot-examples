import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        root.chartPane({storepath:'sales.rows', configpath:'sales.chart',
                        id:'sales-chart', height:'560px'});
    }
}

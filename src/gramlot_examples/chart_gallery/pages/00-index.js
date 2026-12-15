import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
import {galleryLink} from '@gramlot/gramlot-examples/gallery/workspace.js';

export class Page extends GalleryPage {
    static title = 'Chart gallery';

    static galleryTarget = 'gallery';

    main(root) {
        const pane = root.main({padding:'24px', class:'gallery-directory-page'});
        pane.h1(this.constructor.title);
        pane.p('Open Comparing series to link two cursors, draw confidence bands, compare independent samples or explore gaps in a series.');
        pane.p('Choose a chart by the question you want to answer. For a share of a total, open Pie and donut. For a relationship between two numeric measurements, open Scatter points.');
        pane.p('For a distribution, try Boxplot. To follow a flow, try Sankey. If a chart is empty after changing its data, open When a chart cannot be drawn to see how to identify a missing field.');
        galleryLink(pane, 'See charts connected to grids in Base', {current:'chart_gallery', target:this.constructor.galleryTarget, href:this.constructor.galleryHref});
    }
}

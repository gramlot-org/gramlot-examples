import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const frame = root.frameGrid({"datapath": "report", "storepath": ".rows", "rowMode": "values", "searchOn": true,
            "chart": "pie", "chart_engine": "echarts", "chart_captionField": "region",
            "height": "340px"});
        const columns = frame.grid.struct();
        columns.column({field:"region", "name": "Region", "width": "150px"});
        columns.column({field:"revenue", "name": "Revenue", "width": "150px", "dtype": "N"});
    }
}

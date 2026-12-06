import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Charts · Heatmap';

    main(root) {
        const pane = root.main({ datapath: 'heatmap', padding: '12px 20px' });
        const row = pane.formlet({ col_min_width: '20rem', gap: '12px' });
        const frame = row.frameGrid({ storepath: '.rows', rowMode: 'values', height: '420px' });
        const columns = frame.grid.struct();
        columns.column({ field: 'day', name: 'Day', width: '34%' });
        columns.column({ field: 'hour', name: 'Hour', width: '33%' });
        columns.column({
            field: 'events', name: 'Events', width: '33%', dtype: 'L', edit: true,
        });

        const plot = row.div({ height: '420px' });
        plot.chartHeatmap({
            engine: 'echarts', captionField: 'day', secondCaptionField: 'hour',
            measure: 'events', storepath: '.rows', rowMode: 'values',
            seriesOptions: '^.options', height: '100%', min_width: 0,
        });
    }
}

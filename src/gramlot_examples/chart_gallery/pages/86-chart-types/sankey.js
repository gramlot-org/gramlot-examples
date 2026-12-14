import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Charts · Sankey';

    main(root) {
        const pane = root.main({ datapath: 'sankey', padding: '12px 20px' });
        const row = pane.formlet({ col_min_width: '20rem', gap: '12px' });
        const frame = row.frameGrid({ storepath: '.rows', rowMode: 'values', height: '420px' });
        const columns = frame.grid.struct();
        columns.column({ field: 'source', name: 'From', width: '34%', edit: true });
        columns.column({ field: 'target', name: 'To', width: '34%', edit: true });
        columns.column({
            field: 'amount', name: 'Amount', width: '32%', dtype: 'L', edit: true,
        });

        const plot = row.div({ height: '420px' });
        plot.chartSankey({
            engine: 'echarts', captionField: 'source', secondCaptionField: 'target',
            measure: 'amount', storepath: '.rows', rowMode: 'values',
            seriesOptions: '^.options', height: '100%', min_width: 0,
        });
    }
}

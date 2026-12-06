import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

const CRITERIA = [
    ['speed', 'Speed'],
    ['battery', 'Battery'],
    ['camera', 'Camera'],
    ['screen', 'Screen'],
    ['price', 'Value for money'],
];

export class Page extends GalleryPage {
    static title = 'Charts · Radar';

    main(root) {
        const pane = root.main({ datapath: 'radar', padding: '12px 20px' });
        const row = pane.formlet({ col_min_width: '20rem', gap: '12px' });
        const frame = row.frameGrid({ storepath: '.rows', rowMode: 'values', height: '420px' });
        const columns = frame.grid.struct();
        columns.column({ field: 'product', name: 'Product', width: '22%' });
        for (const [code, caption] of CRITERIA) {
            columns.column({
                field: code, name: caption, width: '15.6%', dtype: 'L', edit: true,
            });
        }

        const plot = row.div({ height: '420px' });
        const measures = CRITERIA.map(([code]) => code).join(',');
        plot.chartRadar({
            engine: 'echarts', captionField: 'product', storepath: '.rows', rowMode: 'values',
            seriesOptions: '^.options', measures: measures, height: '100%', min_width: 0,
        });
    }
}

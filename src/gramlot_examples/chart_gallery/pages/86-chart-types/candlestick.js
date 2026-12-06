import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

const FIELDS = [
    ['open', 'Open'],
    ['high', 'High'],
    ['low', 'Low'],
    ['close', 'Close'],
];

export class Page extends GalleryPage {
    static title = 'Charts · Candlestick';

    main(root) {
        const pane = root.main({ datapath: 'candlestick', padding: '12px 20px' });
        const row = pane.formlet({ col_min_width: '20rem', gap: '12px' });
        const frame = row.frameGrid({ storepath: '.rows', rowMode: 'values', height: '420px' });
        const columns = frame.grid.struct();
        columns.column({ field: 'day', name: 'Day', width: '28%', dtype: 'D' });
        for (const [code, caption] of FIELDS) {
            columns.column({
                field: code, name: caption, width: '18%', dtype: 'R', edit: true,
            });
        }

        const plot = row.div({ height: '420px' });
        plot.chartCandlestick({
            engine: 'echarts', captionField: 'day', open: 'open', high: 'high', low: 'low',
            close: 'close', storepath: '.rows', rowMode: 'values', seriesOptions: '^.options',
            height: '100%', min_width: 0,
        });
    }
}

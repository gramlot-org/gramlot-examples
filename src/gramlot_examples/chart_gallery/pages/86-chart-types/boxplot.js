import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

const FIELDS = [
    ['minimum', 'Min'],
    ['q1', 'Q1'],
    ['median', 'Median'],
    ['q3', 'Q3'],
    ['maximum', 'Max'],
];

export class Page extends GalleryPage {
    static title = 'Charts · Boxplot';

    main(root) {
        const pane = root.main({ datapath: 'boxplot', padding: '12px 20px' });
        const row = pane.formlet({ col_min_width: '20rem', gap: '12px' });
        const frame = row.frameGrid({ storepath: '.rows', rowMode: 'values', height: '420px' });
        const columns = frame.grid.struct();
        columns.column({ field: 'group', name: 'Group', width: '25%' });
        for (const [code, caption] of FIELDS) {
            columns.column({
                field: code, name: caption, width: '15%', dtype: 'L', edit: true,
            });
        }

        const plot = row.div({ height: '420px' });
        plot.chartBoxplot({
            engine: 'echarts', captionField: 'group', min: 'minimum', q1: 'q1',
            median: 'median', q3: 'q3', max: 'maximum', storepath: '.rows', rowMode: 'values',
            seriesOptions: '^.options', height: '100%', min_width: 0,
        });
    }
}

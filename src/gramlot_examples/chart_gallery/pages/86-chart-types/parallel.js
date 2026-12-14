import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

const AXES = [
    ['power', 'Power (hp)'],
    ['weight', 'Weight (kg)'],
    ['accel', '0-100 km/h (s)'],
    ['mpg', 'Consumption (l/100 km)'],
    ['price', 'Price (k)'],
];

export class Page extends GalleryPage {
    static title = 'Charts · Parallel coordinates';

    main(root) {
        const pane = root.main({ datapath: 'parallel', padding: '12px 20px' });
        const plot = pane.div({ height: '360px', margin_bottom: '12px' });
        const measures = AXES.map(([code]) => code).join(',');
        plot.chartParallel({
            engine: 'echarts', captionField: 'car', storepath: '.rows', rowMode: 'values',
            seriesOptions: '^.options', measures: measures, height: '100%', min_width: 0,
        });

        const frame = pane.frameGrid({ storepath: '.rows', rowMode: 'values', height: '260px' });
        const columns = frame.grid.struct();
        columns.column({ field: 'car', name: 'Car', width: '16%' });
        for (const [code, caption] of AXES) {
            columns.column({
                field: code, name: caption, width: '16.8%',
                dtype: ['accel', 'mpg'].includes(code) ? 'R' : 'L', edit: true,
            });
        }
    }
}

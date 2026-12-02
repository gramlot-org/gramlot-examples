import {Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {
    static title = 'Charts · Funnel';

    main(root) {
        const pane = root.main({ datapath: 'funnel', padding: '12px 20px' });
        const row = pane.formlet({ col_min_width: '20rem', gap: '12px' });
        const frame = row.frameGrid({ storepath: '.rows', rowMode: 'values', height: '420px' });
        const columns = frame.grid.struct();
        columns.column({ field: 'stage', name: 'Stage', width: '50%' });
        columns.column({
            field: 'deals', name: 'Deals', width: '50%', dtype: 'L', edit: true,
        });

        const plot = row.div({ height: '420px' });
        plot.chartFunnel({
            engine: 'echarts', captionField: 'stage', measure: 'deals', storepath: '.rows',
            rowMode: 'values', seriesOptions: '^.options', height: '100%', min_width: 0,
        });
    }
}

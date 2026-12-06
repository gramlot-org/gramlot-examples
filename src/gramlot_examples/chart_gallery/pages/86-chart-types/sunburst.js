import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

import {branchEditor} from '../../chart_branch_editor.js';

export class Page extends GalleryPage {
    static title = 'Charts · Sunburst';

    main(root) {
        const pane = root.main({ datapath: 'sunburst', padding: '12px 20px' });
        const row = pane.formlet({ col_min_width: '20rem', gap: '12px' });
        branchEditor(row);

        const plot = row.div({ height: '460px' });
        plot.chartSunburst({
            engine: 'echarts', captionField: 'name', measure: 'amount', storepath: '.budget',
            rowMode: 'attributes', seriesOptions: '^.options', height: '100%', min_width: 0,
        });
    }
}

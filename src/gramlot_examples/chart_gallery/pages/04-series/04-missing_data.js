import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Charts · Missing data';

    main(root) {
        const pane = root.main({datapath: 'gaps', padding: '12px 20px'});
        pane.p('Two readings are missing at seconds 4 and 5. Compare the line with and without a bridge.');
        const controls = pane.formlet({columns: 1});
        controls.checkbox({lbl: 'Bridge missing readings', value: '^.styles.signal.spanGaps'});
        pane.chartView({
            engine: 'uplot', chartType: 'line', storepath: '.rows', rowMode: 'values',
            captionField: 'second', valueFields: 'signal',
            seriesOptions: '^.styles',
            height: '340px', width: '100%',
        });
    }
}

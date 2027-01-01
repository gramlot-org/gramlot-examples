import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Charts · Confidence bands';

    main(root) {
        const pane = root.main({datapath: 'interval', padding: '12px 20px'});
        pane.p('Compare the interval at steps 2 and 7. Turn off the shading to see the two bounds.');
        pane.dataFormula({result_path: '.choices', formula: "'#15877c40:' + first + ',transparent:' + second",
            first: 'Shaded::[en]', second: 'Outline only::[en]', _init: true});
        const controls = pane.formlet({columns: 1});
        controls.filteringSelect({lbl: 'Interval shading', value: '^.options.bands.range.fill', values: '^.choices', validate_notnull: true});
        pane.chartView({
            engine: 'uplot', chartType: 'line', storepath: '.rows', rowMode: 'values',
            captionField: 'step', valueFields: 'upper,lower,estimate',
            seriesOptions: '^.styles', engineOptions: '^.options',
            height: '340px', width: '100%',
        });
    }
}

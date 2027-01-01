import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Charts · Independent series';

    main(root) {
        const pane = root.main({datapath: 'clocks', padding: '12px 20px'});
        pane.p('Switch the time column for the probe and watch its peak move between seconds 4 and 6.');
        pane.dataFormula({result_path: '.choices', formula: "'probeSecond:' + first + ',second:' + second",
            first: 'Probe clock::[en]', second: 'Reference clock::[en]', _init: true});
        const controls = pane.formlet({columns: 1});
        controls.filteringSelect({lbl: 'Probe time column', value: '^.options.xFields.probe', values: '^.choices', validate_notnull: true});
        pane.chartView({
            engine: 'uplot', chartType: 'line', storepath: '.rows', rowMode: 'values',
            captionField: 'second', valueFields: 'reference,probe',
            seriesOptions: '^.styles', engineOptions: '^.options',
            height: '340px', width: '100%',
        });
    }
}

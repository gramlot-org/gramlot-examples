import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Charts · Independent series';

    main(root) {
        const pane = root.main({datapath: 'clocks', padding: '12px 20px'});
        pane.p('Switch the time column for the probe and watch its peak move between seconds 4 and 6.');
        const controls = pane.formlet({columns: 1});
        const choice = controls.select({lbl: 'Probe time column', value: '^.options.xFields.probe'});
        choice.option('Probe clock', {value: 'probeSecond'});
        choice.option('Reference clock', {value: 'second'});
        pane.chartView({
            engine: 'uplot', chartType: 'line', storepath: '.rows', rowMode: 'values',
            captionField: 'second', valueFields: 'reference,probe',
            seriesOptions: '^.styles', engineOptions: '^.options',
            height: '340px', width: '100%',
        });
    }
}

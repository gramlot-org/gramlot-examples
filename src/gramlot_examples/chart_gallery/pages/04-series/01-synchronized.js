import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Charts · Synchronized charts';

    main(root) {
        const pane = root.main({datapath: 'paired', padding: '12px 20px'});
        pane.p('Move over either plot and compare the two readings at second 6.');
        const controls = pane.formlet({columns: 1});
        const choice = controls.select({lbl: 'Cursor tracking', value: '^.peer.syncKey'});
        choice.option('Linked', {value: 'run'});
        choice.option('Separate', {value: 'separate'});
        pane.chartView({
            engine: 'uplot', chartType: 'line', storepath: '.rows', rowMode: 'values',
            captionField: 'second', valueFields: 'speed',
            seriesOptions: '^.styles', engineOptions: '^.options',
            height: '230px', width: '100%',
        });
        pane.chartView({
            engine: 'uplot', chartType: 'line', storepath: '.rows', rowMode: 'values',
            captionField: 'second', valueFields: 'power',
            seriesOptions: '^.styles', engineOptions: '^.peer',
            height: '230px', width: '100%',
        });
    }
}

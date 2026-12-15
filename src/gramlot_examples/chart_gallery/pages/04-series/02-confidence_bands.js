import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Charts · Confidence bands';

    main(root) {
        const pane = root.main({datapath: 'interval', padding: '12px 20px'});
        pane.p('Compare the interval at steps 2 and 7. Turn off the shading to see the two bounds.');
        const controls = pane.formlet({columns: 1});
        const choice = controls.select({lbl: 'Interval shading', value: '^.options.bands.range.fill'});
        choice.option('Shaded', {value: '#15877c40'});
        choice.option('Outline only', {value: 'transparent'});
        pane.chartView({
            engine: 'uplot', chartType: 'line', storepath: '.rows', rowMode: 'values',
            captionField: 'step', valueFields: 'upper,lower,estimate',
            seriesOptions: '^.styles', engineOptions: '^.options',
            height: '340px', width: '100%',
        });
    }
}

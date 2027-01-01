import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Charts · When a chart cannot be drawn';

    main(root) {
        const pane = root.main({ datapath: 'diagnosis', padding: '12px 20px' });
        // A choice code cannot be empty: `none` stands for the empty string. Null stays null, and the field is blank.
        pane.dataFormula({ result_path: '.closeValues', formula: "'close:' + close + '|volume:' + volume + '|none:' + none",
            close: 'Close::[en/finance]', volume: 'Volume::[en/finance]', none: 'None::[en]', _init: true });
        pane.dataFormula({ result_path: '.closeChoice', formula: "close === '' ? 'none' : close", close: '^.close', _init: true });
        pane.dataFormula({ result_path: '.close', formula: "choice === 'none' ? '' : choice", choice: '^.closeChoice' });
        pane.dataFormula({ result_path: '.measuresValues', formula: "'open,close:' + both + '|volume:' + volume + '|none:' + none",
            both: 'Open and close::[en]', volume: 'Volume::[en/finance]', none: 'None::[en]', _init: true });
        pane.dataFormula({ result_path: '.measuresChoice', formula: "measures === '' ? 'none' : measures", measures: '^.measures', _init: true });
        pane.dataFormula({ result_path: '.measures', formula: "choice === 'none' ? '' : choice", choice: '^.measuresChoice' });
        const controls = pane.formlet({ col_min_width: '12rem', gap: '12px', margin_bottom: '12px' });
        controls.filteringSelect({ id: 'diagnosis-close', lbl: 'Close column', value: '^.closeChoice',
            values: '^.closeValues', separator: '|', validate_notnull: true });
        controls.filteringSelect({ id: 'diagnosis-measures', lbl: 'Bar measures', value: '^.measuresChoice',
            values: '^.measuresValues', separator: '|', validate_notnull: true });
        const row = pane.formlet({ col_min_width: '20rem', gap: '12px' });
        const candles = row.div({ height: '340px' });
        candles.chartCandlestick({
            engine: 'echarts', captionField: 'day', open: 'open', high: 'high', low: 'low',
            close: '^.close', storepath: '.rows', rowMode: 'values',
            seriesOptions: '^.options', height: '100%', min_width: 0,
        });
        const bars = row.div({ height: '340px' });
        bars.chartBar({
            engine: 'echarts', captionField: 'day', measures: '^.measures',
            storepath: '.rows', rowMode: 'values', seriesOptions: '^.options', height: '100%',
            min_width: 0,
        });
    }
}

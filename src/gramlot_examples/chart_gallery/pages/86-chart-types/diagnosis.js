import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Charts · When a chart cannot be drawn';

    main(root) {
        const pane = root.main({ datapath: 'diagnosis', padding: '12px 20px' });
        const controls = pane.formlet({ col_min_width: '12rem', gap: '12px', margin_bottom: '12px' });
        const close = controls.select({ id: 'diagnosis-close', lbl: 'Close column', value: '^.close' });
        for (const [value, caption] of [['close', 'Close'], ['volume', 'Volume'], ['', 'None']]) {
            close.option(caption, { value: value });
        }
        const measures = controls.select({ id: 'diagnosis-measures', lbl: 'Bar measures', value: '^.measures' });
        for (const [value, caption] of [['open,close', 'Open and close'], ['volume', 'Volume'], ['', 'None']]) {
            measures.option(caption, { value: value });
        }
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

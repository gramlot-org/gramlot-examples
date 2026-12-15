import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Signal remote control';

    main(root) {
        const pane = root.main({datapath: 'lab', padding: '12px'});
        pane.h1(Page.title);
        pane.p('Drive the lab below. Its own controls still work. The console sends changes in one direction and reads back the mixed peak.');
        const bar = pane.formlet({col_min_width: '9rem'});
        bar.horizontalSlider({lbl: 'A frequency (Hz)', value: '^.a.params.frequency', min: 0, max: 16,
            step: 1, showValue: true, live: true});
        bar.horizontalSlider({lbl: 'B phase (°)', value: '^.b.params.phase', min: 0, max: 360,
            step: 15, showValue: true, live: true});
        const mode = bar.select({lbl: 'Operation', value: '^.mix.operation'});
        for (const [value, label] of [['sum', 'Sum'], ['difference', 'Subtract from A'], ['product', 'Multiply'], ['mean', 'Average']]) {
            mode.option(label, {value});
        }
        bar.checkbox({value: '^.running', lbl: 'Time', label: 'Animate'});
        pane.p('^.readback', {mask: 'Peak reported by the lab  {}', role: 'status'});
        pane.iframe({id: 'instrument', src: './signal_lab?wrapper=data', title: 'Interactive signal laboratory',
            copy_paths: 'lab.a.params.frequency,lab.b.params.phase,lab.mix.operation,lab.running',
            width: '100%', height: '860px', border: '0'});
        pane.dataSubscriber({destination_path: '.readback', ext_path: 'lab.result.peak', iframe: 'instrument'});
    }
}

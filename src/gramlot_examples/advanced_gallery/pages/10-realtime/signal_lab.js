import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Interactive signal laboratory';

    main(root) {
        const lab = root.main({datapath: 'lab', class: 'signal-lab'});
        lab.h1(Page.title);
        lab.p('Mix up to four signals. Move across a plot to compare the same instant on every trace.');
        const bar = lab.formlet({col_min_width: '8rem', class: 'lab-bar'});
        this.choice(bar, 'Generators', '^.mix.count', [['1', 'A'], ['2', 'A and B'], ['3', 'A to C'], ['4', 'A to D']]);
        this.choice(bar, 'Operation', '^.mix.operation', [
            ['sum', 'Sum'], ['difference', 'Subtract from A'], ['product', 'Multiply'], ['mean', 'Average']]);
        this.choice(bar, 'Samples / s', '^.mix.rate', ['64', '128', '256', '512'].map(n => [n, n]));
        bar.checkbox({value: '^.running', lbl: 'Time', label: 'Animate'});
        lab.dataFormula({result_path: '.step', formula: '1 / Number(rate)', rate: '^.mix.rate', _init: true});
        lab.dataFormula({result_path: '.interval', formula: 'running ? 0.1 : 0', running: '^.running', _init: true});
        lab.dataController({script: "this.SET('.offset', (offset + 1) % 100)", offset: '=.offset', _timing: '^.interval'});
        const sources = lab.div({class: 'lab-sources'});
        for (const [index, name] of [...'ABCD'].entries()) {
            this.generator(sources.section({datapath: '.' + name.toLowerCase(), class: 'lab-card',
                hidden: '^lab.mix.count:=Number({}) <= ' + index}), name, index + 1);
        }
        lab.dataFormula({result_path: '.result.samples', func: 'mixSamples', operation: '^.mix.operation', count: '^.mix.count',
            a: '^.a.samples', b: '^.b.samples', c: '^.c.samples', d: '^.d.samples', _init: true});
        const result = lab.section({datapath: '.result', class: 'lab-card lab-result'});
        const heading = result.div({class: 'lab-head'});
        heading.h2('Mixed signal');
        heading.span('^.peak', {mask: 'Peak  {}', class: 'lab-peak'});
        result.dataFormula({result_path: '.peak', func: 'peak', samples: '^.samples', _init: true});
        this.plot(result, '190px');
        const presets = lab.div({class: 'lab-presets'});
        this.choice(presets, 'Preset', '^.slot', ['1', '2', '3'].map(n => [n, 'Slot ' + n]));
        presets.button('Save', {fire: '.save'});
        presets.button('Restore', {fire: '.restore'});
        presets.span('^.message', {role: 'status'});
        lab.dataController({func: 'saveSignal', _fired: '^.save', slot: '=.slot'});
        lab.dataController({func: 'restoreSignal', _fired: '^.restore', slot: '=.slot'});
    }

    choice(parent, label, path, options) {
        const selector = parent.select({lbl: label, value: path});
        for (const [value, caption] of options) selector.option(caption, {value});
    }

    generator(pane, name, seed) {
        const header = pane.div({class: 'lab-head'});
        const caption = header.div();
        caption.h2('Signal ' + name);
        caption.span('^.summary', {class: 'lab-reading'});
        pane.dataFormula({result_path: '.summary', func: 'reading', params: '^.params', _init: true});
        this.choice(header, 'Waveform', '^.params.wave', [
            ['sine', 'Sine'], ['square', 'Square'], ['triangle', 'Triangle'], ['saw', 'Sawtooth']]);
        const knobs = pane.formlet({columns: 2, class: 'lab-knobs'});
        for (const [lbl, value, max, step] of [['Frequency (Hz)', '^.params.frequency', 16, 1],
            ['Amplitude', '^.params.amplitude', 1, 0.05], ['Phase (°)', '^.params.phase', 360, 15],
            ['Noise', '^.params.noise', 0.5, 0.05]]) {
            knobs.horizontalSlider({lbl, value, min: 0, max, step, live: true, showValue: true});
        }
        pane.dataFormula({result_path: '.samples', func: 'waveSamples', params: '^.params', seed,
            rate: '^lab.mix.rate', offset: '^lab.offset', _init: true});
        this.plot(pane, '150px', {sampleMin: -1.5, sampleMax: 1.5});
    }

    plot(pane, height, scale) {
        pane.chartView({engine: 'uplot', chartType: 'line', rowMode: 'samples', storepath: '.samples',
            captionField: 'seconds', valueFields: 'level', sampleStep: '^lab.step',
            seriesOptions: '^.styles', engineOptions: '^lab.cursor', legend: false, width: '100%', height, ...scale});
    }
}

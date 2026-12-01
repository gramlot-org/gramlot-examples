import {Page as BasePage} from '@gramlot/gramlot/page';

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const WHITE_WIDTH = 40;
const WHITE_HEIGHT = 200;
const BLACK_WIDTH = 24;
const BLACK_HEIGHT = 125;
const LAYERS = ['osc1', 'osc2', 'osc3'];
/** The waveform choices: value, caption and the SVG path of one icon, drawn on a 24×24 grid. */
const WAVEFORMS = [
    ['sine', 'Sine', 'M2 12 C5 2 8 2 12 12 C16 22 19 22 22 12'],
    ['triangle', 'Triangle', 'M2 12 L7 4 L17 20 L22 12'],
    ['sawtooth', 'Saw', 'M2 18 L12 6 L12 18 L22 6 L22 18'],
    ['square', 'Square', 'M2 18 L2 6 L12 6 L12 18 L22 18 L22 6'],
];
/** An image asset URL with one waveform path; the toolbar paints it with icon_color. */
const waveIcon = path => 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="#000" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`);


/** The Page of the synthesizer. 03-synthesizer.py and 03-synthesizer.rs build the same Page;
 * the three use the Logic of 03-synthesizer_aux.js.
 * Three octaves, C3 to C6 before the Octave transpose. Each key writes the note and its intensity under `keyboard`.
 * The intensity is 1 at the top of the key and 127 at its bottom edge.
 * Every held note sounds: `keyboard.held` holds one node for each note, with its intensity.
 * The mouse, the computer keys and Hold mode write it. The sound under `keyboard.synth` mixes three oscillator layers, edited in the Sound drawer
 * and saved as named presets. The Scope drawer shows the waveform, harmonics and Lissajous figure of the output. */
export class Page extends BasePage {
    static title = 'Synthesizer';

    main(root) {
        const border = root.borderContainer({height: '100vh', design: 'sidebar', datapath: 'keyboard', class: 'synth-frame'});
        this.soundsDrawer(border.contentPane({region: 'left', width: 220, splitter: true, minSize: 160, maxSize: 360,
            drawer: true, drawer_label: 'Sounds', class: 'sounds-drawer'}));
        this.soundDrawer(border.contentPane({region: 'right', width: 340, splitter: true, minSize: 280, maxSize: 520,
            drawer: 'close', drawer_label: 'Sound', class: 'sound-drawer'}));
        this.scopeDrawer(border.contentPane({region: 'bottom', height: 250, splitter: true, minSize: 180, maxSize: 480,
            drawer: 'close', drawer_label: 'Scope', class: 'scope-drawer', datapath: '.scope'}));
        // The handlers only call the shared Logic (03-synthesizer_aux.js), the same for the three languages.
        const stage = border.contentPane({region: 'center', class: 'stage', tabindex: 0,
            connect_onkeydown: 'gramlot.logic.computerKey(this, event, true)',
            connect_onkeyup: 'gramlot.logic.computerKey(this, event, false)'});
        const pane = stage.div({class: 'synth'});
        const header = pane.header({class: 'synth-header'});
        header.h1('Gramlot Synth');
        this.display(header.formlet({columns: 5, class: 'display'}));
        this.controls(pane.div({class: 'panel'}));
        this.keyboard(pane.div({class: 'keybed'}), 48, 3);
        pane.p('Shift: hold · Z/X: octave', {class: 'keys-hint'});
        pane.dataController({func: 'syncVoices', held: '^.held', transpose: '=.transpose', layers: '=.synth.layers', attack: '=.synth.attack', release: '=.synth.release',
            cutoff: '=.synth.cutoff', resonance: '=.synth.resonance', volume: '=.synth.volume',
            vibratoRate: '=.synth.vibratoRate', vibratoDepth: '=.synth.vibratoDepth', balance: '=.synth.balance'});
        pane.dataController({func: 'updateSynth', cutoff: '^.synth.cutoff', resonance: '^.synth.resonance', volume: '^.synth.volume',
            vibratoRate: '^.synth.vibratoRate', vibratoDepth: '^.synth.vibratoDepth', balance: '^.synth.balance'});
        pane.dataController({func: 'listPresets', _onStart: true});
        pane.dataController({func: 'selectSound', selection: '^.librarySelection'});
        pane.dataController({func: 'releaseAll', hold: '^.hold', held: '=.held'});
    }

    /** The current preset, the last note, its MIDI number, its intensity and the Hold state (Shift). */
    display(readouts) {
        readouts.div('^.preset', {lbl: 'Sound', id: 'sound'});
        readouts.div('^.note', {lbl: 'Note', id: 'note'});
        readouts.div('^.midi', {lbl: 'MIDI', id: 'midi'});
        readouts.div('^.intensity', {lbl: 'Intensity', id: 'intensity'});
        readouts.dataFormula({result_path: '.holdText', formula: "hold ? 'ON' : '–'", hold: '^.hold', _init: true});
        readouts.div('^.holdText', {lbl: 'Hold', id: 'hold'});
    }

    /** The sound library: factory sounds and the ones saved in this browser, with a search field. */
    soundsDrawer(drawer) {
        drawer.h2('Sounds', {class: 'drawer-title'});
        drawer.textbox({value: '^.soundSearch', placeholder: 'Search', id: 'sound-search', width: '100%', live: true});
        drawer.tree({storepath: '.library', selectedPath: '^.librarySelection', labelAttribute: 'caption',
            hideValues: true, searchText: '^.soundSearch', selectedLabelClass: 'chosen-sound', id: 'sound-library'});
    }

    /** Keys, envelope, filter, vibrato and output, one module for each stage of the sound. */
    controls(panel) {
        const keys = this.module(panel, 'Keys', 1);
        keys.knob({value: '^.velocity', default: 100, min: 1, max: 127, step: 1, lbl: 'Key velocity', lbl_position: 'BC', showValue: true, live: true});
        keys.knob({value: '^.transpose', default: 0, min: -2, max: 2, step: 1, lbl: 'Octave', lbl_position: 'BC', showValue: true, live: true});
        const synth = panel.div({datapath: '.synth', class: 'modules'});
        const envelope = this.module(synth, 'Envelope', 1);
        envelope.knob({value: '^.attack', default: 10, min: 0, max: 2000, step: 10, lbl: 'Attack ms', lbl_position: 'BC', showValue: true, live: true});
        envelope.knob({value: '^.release', default: 400, min: 0, max: 3000, step: 10, lbl: 'Release ms', lbl_position: 'BC', showValue: true, live: true});
        const filter = this.module(synth, 'Filter', 1);
        filter.knob({value: '^.cutoff', default: 2000, min: 100, max: 12000, step: 50, lbl: 'Cutoff Hz', lbl_position: 'BC', showValue: true, live: true});
        filter.knob({value: '^.resonance', default: 1, min: 0.1, max: 20, step: 0.1, lbl: 'Resonance', lbl_position: 'BC', showValue: true, live: true});
        const vibrato = this.module(synth, 'Vibrato', 1);
        vibrato.knob({value: '^.vibratoRate', default: 5, min: 0.5, max: 12, step: 0.5, lbl: 'Rate Hz', lbl_position: 'BC', showValue: true, live: true});
        vibrato.knob({value: '^.vibratoDepth', default: 0, min: 0, max: 100, step: 1, lbl: 'Depth ¢', lbl_position: 'BC', showValue: true, live: true});
        const output = this.module(synth, 'Output', 1);
        output.knob({value: '^.volume', default: 70, min: 0, max: 100, step: 1, lbl: 'Volume', lbl_position: 'BC', showValue: true, live: true});
        output.knob({value: '^.balance', default: 0, min: -100, max: 100, step: 1, lbl: 'Balance', lbl_position: 'BC', showValue: true, live: true});
    }

    /** A titled panel section with a formlet of `columns` knobs. */
    module(parent, title, columns) {
        const section = parent.section({class: 'module'});
        section.h2(title);
        const knobs = section.formlet({columns, class: 'knobs'});
        return knobs;
    }

    /** The oscillator layers of the sound and the command that saves it under a name. */
    soundDrawer(drawer) {
        drawer.h2('Sound design', {class: 'drawer-title'});
        LAYERS.forEach((layer, index) => this.layer(drawer.section({class: 'layer', datapath: `.synth.layers.${layer}`}), index + 1));
        const save = drawer.section({class: 'layer'});
        save.h3('Save sound');
        const form = save.formlet({columns: 1});
        form.textbox({value: '^.presetName', lbl: 'Name', id: 'preset-name', width: '100%'});
        const button = save.button('Save', {id: 'save-preset', disabled: "^.presetName:={} ? false : true"});
        button.dataController({func: 'savePreset', name: '=.presetName', sound: '=.synth'});
    }

    /** One oscillator: on/off, waveform, octave, detune and level. */
    layer(section, number) {
        const head = section.div({class: 'layer-head'});
        head.h3(`Oscillator ${number}`);
        head.checkbox({value: '^.on', default: number === 1, mode: 'switch', aria_label: `Oscillator ${number} on`});
        // A toolbar of waveform icons: the checked command shows the theme selection background.
        const waves = section.menu({presentation: 'bar', labelPosition: 'tooltip', icon_size: 28, icon_color: '#ff8a1f',
            aria_label: 'Waveform', class: 'waveforms', width: '100%'});
        WAVEFORMS.forEach(([value, caption, path], index) => {
            // Flexible spacers between the icons spread them over the whole width.
            if (index) waves.spacer({flex: 1});
            waves.menuline({caption, icon: waveIcon(path), checked: `^.waveform:={} === '${value}'`,
                action: `this.SET('.waveform', '${value}')`});
        });
        const knobs = section.formlet({columns: 3, class: 'knobs'});
        knobs.knob({value: '^.octave', default: 0, min: -2, max: 2, step: 1, lbl: 'Octave', lbl_position: 'BC', showValue: true, live: true});
        knobs.knob({value: '^.detune', default: 0, min: -50, max: 50, step: 1, lbl: 'Detune ¢', lbl_position: 'BC', showValue: true, live: true});
        knobs.knob({value: '^.level', default: 70, min: 0, max: 100, step: 1, lbl: 'Level', lbl_position: 'BC', showValue: true, live: true});
    }

    /** The waveform and harmonics charts of the output, with the chartView of the microphone example. */
    scopeDrawer(drawer) {
        const scopes = drawer.div({class: 'scopes'});
        this.signalChart(scopes.section({class: 'scope', datapath: '.waveform'}), 'Waveform', 'milliseconds', 'amplitude', -1, 1, 'line');
        this.signalChart(scopes.section({class: 'scope', datapath: '.harmonics'}), 'Harmonics', 'harmonic', 'level', 0, 1, 'bar');
        this.lissajous(scopes.section({class: 'scope', datapath: '.lissajous'}));
    }

    /** The output against itself a quarter period later: a sine draws a circle, other waveforms their own figure.
     * The polyline reads its points from `.points`, written by the Logic. */
    lissajous(pane) {
        pane.h2('Lissajous');
        const plot = pane.svg({viewBox: '-1.1 -1.1 2.2 2.2', class: 'lissajous-plot', role: 'img', aria_label: 'Lissajous figure'});
        plot.line({x1: -1, y1: 0, x2: 1, y2: 0, class: 'lissajous-axis'});
        plot.line({x1: 0, y1: -1, x2: 0, y2: 1, class: 'lissajous-axis'});
        plot.polyline({points: '^.points', class: 'lissajous-trace'});
    }

    /** A chart of `.samples`: a line for the waveform, bars for the harmonics.
     * The shared Data file sets `.options` and the initial waveform `.step`. */
    signalChart(pane, title, coordinate, measure, minimum, maximum, chartType) {
        pane.h2(title);
        // uPlot draws lines only: the harmonic bars use ECharts.
        pane.chartView({storepath: '.samples', rowMode: 'samples', engine: chartType === 'bar' ? 'echarts' : 'uplot', chartType,
            captionField: coordinate, valueFields: measure, sampleStart: chartType === 'bar' ? 1 : 0,
            sampleStep: chartType === 'bar' ? 1 : '^.step', sampleMin: minimum, sampleMax: maximum, seriesOptions: '^.options', legend: false, axes: false, height: '160px'});
    }

    /** Draws `octaves` octaves plus a final C, starting at the MIDI note `first`.
     * `data-midi` and `.held` name the screen key; the sounding pitch adds the Octave transpose. */
    keyboard(pane, first, octaves) {
        const whiteCount = octaves * 7 + 1;
        const drawing = pane.svg({viewBox: `0 0 ${whiteCount * WHITE_WIDTH} ${WHITE_HEIGHT}`,
            class: 'keyboard', role: 'img', aria_label: 'Keyboard',
            connect_onpointerdown: 'gramlot.logic.keyboardPress(this, event)',
            connect_onpointermove: 'gramlot.logic.keyboardGlide(this, event)',
            connect_onpointerup: 'gramlot.logic.keyboardRelease(this)',
            connect_onpointerleave: 'gramlot.logic.keyboardRelease(this)'});
        const defs = drawing.defs();
        const white = defs.linearGradient({id: 'white-key', x1: 0, y1: 0, x2: 0, y2: 1});
        white.stop({offset: '0%', stop_color: '#f4f4f0'});
        white.stop({offset: '88%', stop_color: '#ffffff'});
        white.stop({offset: '100%', stop_color: '#d8d8d2'});
        const black = defs.linearGradient({id: 'black-key', x1: 0, y1: 0, x2: 0, y2: 1});
        black.stop({offset: '0%', stop_color: '#1a1a1a'});
        black.stop({offset: '85%', stop_color: '#3a3a3a'});
        black.stop({offset: '100%', stop_color: '#111111'});
        const whites = drawing.g({class: 'whites'});
        const blacks = drawing.g({class: 'blacks'});
        let x = 0;
        for (let midi = first; midi <= first + octaves * 12; midi += 1) {
            const name = NOTE_NAMES[midi % 12] + (Math.floor(midi / 12) - 1);
            if (name.includes('#')) {
                blacks.rect({id: `key-${name}`, class: `^.held.n${midi}:={} ? 'key black on' : 'key black'`, data_midi: midi,
                    x: x - BLACK_WIDTH / 2, y: -4, width: BLACK_WIDTH, height: BLACK_HEIGHT, rx: 3});
            } else {
                whites.rect({id: `key-${name}`, class: `^.held.n${midi}:={} ? 'key white on' : 'key white'`, data_midi: midi,
                    x: x + 1, y: -4, width: WHITE_WIDTH - 2, height: WHITE_HEIGHT, rx: 5});
                if (name.startsWith('C')) {
                    // The C label follows the Octave transpose.
                    const octave = Math.floor(midi / 12) - 1;
                    pane.dataFormula({result_path: `.labels.c${octave}`, formula: `'C' + (${octave} + (transpose ?? 0))`,
                        transpose: '^.transpose', _init: true});
                    whites.text(`^.labels.c${octave}`, {class: 'key-label', x: x + WHITE_WIDTH / 2, y: WHITE_HEIGHT - 14, text_anchor: 'middle'});
                }
                x += WHITE_WIDTH;
            }
        }
    }
}

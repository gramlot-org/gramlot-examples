/** A polyphonic synthesizer: the Page and the Logic. 03-synthesizer.py and 03-synthesizer.rs build the same Page
 * and load this module for its Logic, so the three pages share one Logic.
 * The Logic plays the notes with Web Audio, draws the scopes, keeps the sound library and handles the keys. */
import {Page as BasePage} from '@gramlot/gramlot/page';
import {Bag} from '@gramlot/gramlot';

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
 * the three use the Logic below.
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
        // The handlers only call the shared Logic below, the same for the three languages.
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

// 8192 samples: about 186 ms, enough for three periods of the lowest notes and fine harmonic bins.
const FFT_SIZE = 8192;
const SCOPE_PERIODS = 3;
const HARMONICS = 16;
const MINIMUM_DB = -100;
const FRAME_MS = 50;
const STORAGE_KEY = 'gramlot-synth-presets';
/** Computer keys from C upwards: the home row plays white keys, the row above plays black keys. */
const COMPUTER_KEYS = 'awsedftgyhujkolp;';

/** One factory sound: envelope, filter, volume, up to three oscillator layers and vibrato.
 * Each layer is [waveform, octave, detune in cents, level]; a missing layer is off.
 * `vibrato` is [rate in Hz, depth in cents]; without it the depth is 0. */
function sound(attack, release, cutoff, resonance, volume, layers, vibrato = [5, 0]) {
    const off = ['sine', 0, 0, 50];
    const [vibratoRate, vibratoDepth] = vibrato;
    const result = {attack, release, cutoff, resonance, volume, balance: 0, vibratoRate, vibratoDepth, layers: {}};
    LAYERS.forEach((layer, index) => {
        const [waveform, octave, detune, level] = layers[index] ?? off;
        result.layers[layer] = {on: index < layers.length, waveform, octave, detune, level};
    });
    return result;
}

/** Sounds offered before the user saves any, by category: the values under `keyboard.synth`. */
const FACTORY_PRESETS = {
    Keys: {
        'Organ': sound(5, 150, 9000, 0.7, 65, [['sine', 0, 0, 80], ['sine', 1, 0, 50], ['sine', -1, 0, 60]]),
        'Electric piano': sound(5, 700, 4000, 1, 70, [['sine', 0, 0, 80], ['triangle', 1, 3, 25]]),
        'Clav': sound(2, 150, 3500, 3, 65, [['square', 0, 0, 60], ['triangle', 1, 0, 40]]),
        'Bells': sound(2, 2500, 8000, 1, 60, [['sine', 0, 0, 70], ['sine', 2, 0, 35], ['triangle', 1, 7, 25]]),
    },
    Bass: {
        'Sub bass': sound(5, 200, 800, 1, 80, [['sine', -1, 0, 90], ['triangle', 0, 0, 30]]),
        'Saw bass': sound(2, 180, 900, 6, 70, [['sawtooth', -1, 0, 80], ['square', -1, 5, 50]]),
        'Acid': sound(2, 120, 600, 16, 65, [['sawtooth', -1, 0, 90]]),
    },
    Lead: {
        'Init saw': sound(10, 400, 2000, 1, 70, [['sawtooth', 0, 0, 80]]),
        'Square lead': sound(5, 300, 3500, 2, 65, [['square', 0, 0, 80], ['square', 0, 8, 60]]),
        'Bright lead': sound(5, 350, 7000, 3, 60, [['sawtooth', 0, 0, 80], ['sawtooth', 1, 5, 45]]),
        'Flute': sound(120, 350, 2500, 1, 70, [['sine', 0, 0, 85], ['triangle', 1, 0, 20]], [5, 15]),
    },
    Pad: {
        'Soft pad': sound(800, 2000, 1200, 4, 70, [['triangle', 0, -6, 70], ['triangle', 0, 6, 70]]),
        'Supersaw': sound(30, 900, 5000, 2, 60, [['sawtooth', 0, -12, 70], ['sawtooth', 0, 12, 70], ['sawtooth', -1, 0, 50]]),
        'Strings': sound(400, 1500, 2800, 1, 65, [['sawtooth', 0, -8, 70], ['sawtooth', 0, 8, 70], ['sawtooth', -1, 0, 40]], [5.5, 8]),
        'Choir': sound(600, 1800, 1600, 5, 70, [['triangle', 0, -5, 70], ['triangle', 0, 5, 70], ['sine', 1, 0, 30]], [4.5, 12]),
        'Dark drone': sound(1500, 3000, 500, 8, 70, [['sawtooth', -2, 0, 70], ['square', -1, 3, 50], ['sine', 0, 0, 40]]),
    },
    FX: {
        'Sci-fi': sound(300, 3000, 12000, 18, 55, [['square', 1, 50, 60], ['sawtooth', 2, -50, 50]]),
        'Metal hit': sound(0, 1200, 6000, 12, 55, [['square', 0, 0, 60], ['square', 1, 37, 50], ['sawtooth', 2, -23, 40]]),
    },
};

/** Web Audio in the browser: for each held note, oscillator layers → envelope; then all voices →
 * low-pass filter → volume → balance → compressor → analyser → speakers. Presets live in the browser localStorage. */
export class Logic {
    /** keydown (`down` true) and keyup on the stage. The computer keys play the screen keys from C4.
     * Z and X transpose the whole keyboard one octave down or up. Shift held down is Hold:
     * notes played meanwhile keep sounding, and releasing Shift releases them. */
    computerKey(node, event, down) {
        this.unlockAudio();
        if (event.repeat) return;
        if (event.key === 'Shift') {
            node.SET('.hold', down);
            return;
        }
        if (event.target.closest('input, textarea, select, [contenteditable]')) return;
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        const key = event.key.toLowerCase();
        if (key === 'z' || key === 'x') {
            if (down) node.SET('.transpose', Math.max(-2, Math.min(2, (node.GET('.transpose') ?? 0) + (key === 'z' ? -1 : 1))));
            return;
        }
        const index = COMPUTER_KEYS.indexOf(key);
        if (index < 0) return;
        event.preventDefault();
        const midi = 60 + index;
        const path = '.held.n' + midi;
        if (!down) {
            if (!node.GET('.hold')) node.SET(path, null);
            return;
        }
        const intensity = node.GET('.velocity') ?? 100;
        this.showNote(node, midi, intensity);
        node.SET(path, node.GET('.hold') && node.GET(path) ? null : intensity);
    }

    /** pointerdown on the keyboard: the key plays with the intensity of the pointer position.
     * In Hold mode the click turns the note on or off. */
    keyboardPress(node, event) {
        this.unlockAudio();
        const key = event.target.closest('.key');
        if (!key) return;
        const midi = Number(key.getAttribute('data-midi'));
        const intensity = this.intensityAt(key, event);
        const path = '.held.n' + midi;
        this.showNote(node, midi, intensity);
        if (node.GET('.hold')) {
            node.SET(path, node.GET(path) ? null : intensity);
            return;
        }
        node.SET('.mouseNote', path);
        node.SET(path, intensity);
    }

    /** pointermove while the mouse holds a note. On the same key the vertical position changes the intensity;
     * entering another key releases the old note and plays the new one (glissando). */
    keyboardGlide(node, event) {
        const path = node.GET('.mouseNote');
        if (!path) return;
        const key = event.target.closest('.key');
        if (!key) return;
        const midi = Number(key.getAttribute('data-midi'));
        const next = '.held.n' + midi;
        const intensity = this.intensityAt(key, event);
        if (next === path) {
            node.SET('.intensity', intensity);
            node.SET(path, intensity);
            return;
        }
        this.showNote(node, midi, intensity);
        node.SET(path, null);
        node.SET('.mouseNote', next);
        node.SET(next, intensity);
    }

    /** pointerup or pointerleave: the note held by the mouse ends. */
    keyboardRelease(node) {
        this.unlockAudio();
        const path = node.GET('.mouseNote');
        if (!path) return;
        node.SET('.mouseNote', null);
        node.SET(path, null);
    }

    /** The intensity of a key from the pointer: 1 at the top of the key, 127 at its bottom edge. */
    intensityAt(key, event) {
        const box = key.getBoundingClientRect();
        const fraction = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
        return Math.max(1, Math.round(fraction * 127));
    }

    /** Writes the note name, MIDI number and intensity of the display; the pitch adds the Octave transpose. */
    showNote(node, midi, intensity) {
        const pitch = midi + 12 * (node.GET('.transpose') ?? 0);
        node.SET('.note', NOTE_NAMES[pitch % 12] + (Math.floor(pitch / 12) - 1));
        node.SET('.midi', pitch);
        node.SET('.intensity', intensity);
    }
    /** The audio graph for the voices; on its first use it also applies the sound parameters and starts the scopes. */
    audio(node, kwargs) {
        const audio = this.unlockAudio();
        if (!audio.scopeNode) {
            audio.scopeNode = node;
            this.updateSynth(null, kwargs);
            node.SET('.scope.waveform.step', 1000 / audio.context.sampleRate);
            this.watchScope(node);
        }
        return audio;
    }

    /** Creates the audio graph if needed and resumes a suspended context. The key and mouse handlers
     * call it directly inside the user gesture: Safari starts audio only there. */
    unlockAudio() {
        if (!this.synthAudio) {
            const context = new AudioContext();
            const filter = context.createBiquadFilter();
            const volume = context.createGain();
            const analyser = context.createAnalyser();
            const compressor = context.createDynamicsCompressor();
            const panner = context.createStereoPanner();
            filter.type = 'lowpass';
            analyser.fftSize = FFT_SIZE;
            analyser.minDecibels = MINIMUM_DB;
            filter.connect(volume).connect(panner).connect(compressor).connect(analyser).connect(context.destination);
            // One vibrato LFO for all voices: its output, scaled to cents, drives the detune of every oscillator.
            const vibrato = context.createOscillator();
            const vibratoDepth = context.createGain();
            vibrato.connect(vibratoDepth);
            vibrato.start();
            this.synthAudio = {context, filter, volume, panner, analyser, vibrato, vibratoDepth, voices: new Map(), activeUntil: 0, scopeNode: null};
        }
        const audio = this.synthAudio;
        if (audio.context.state !== 'running') audio.context.resume();
        return audio;
    }

    /** Starts a voice for each new note in `.held` and releases the voices whose note left it. */
    syncVoices(node, kwargs) {
        const audio = this.audio(node, kwargs);
        const now = audio.context.currentTime;
        const wanted = new Map();
        for (const entry of kwargs.held?.getNodes() ?? []) if (entry.value) wanted.set(Number(entry.label.slice(1)), entry.value);
        for (const [midi, voice] of audio.voices) {
            if (wanted.has(midi)) continue;
            audio.voices.delete(midi);
            this.releaseVoice(voice, now, kwargs.release / 1000);
        }
        for (const [midi, intensity] of wanted) {
            const voice = audio.voices.get(midi);
            if (!voice) audio.voices.set(midi, this.startVoice(audio, now, midi + 12 * (kwargs.transpose ?? 0), intensity, kwargs));
            else if (voice.intensity !== intensity) this.changeIntensity(voice, now, intensity);
        }
        audio.activeUntil = audio.voices.size ? Infinity : now + kwargs.release / 1000 + 0.2;
    }

    /** One note: the active layers mixed into one envelope that rises to the intensity. */
    startVoice(audio, now, midi, intensity, kwargs) {
        const frequency = 440 * 2 ** ((midi - 69) / 12);
        audio.scopeFrequency = frequency;
        audio.scopePeak = 0;
        const envelope = audio.context.createGain();
        envelope.gain.setValueAtTime(0, now);
        envelope.gain.linearRampToValueAtTime(intensity / 127 * 0.5, now + Math.max(0.005, kwargs.attack / 1000));
        envelope.connect(audio.filter);
        const layers = Object.values(kwargs.layers.asDict(false, false, true)).filter(layer => layer.on);
        const oscillators = layers.map(layer => {
            const oscillator = audio.context.createOscillator();
            const level = audio.context.createGain();
            oscillator.type = layer.waveform;
            oscillator.frequency.value = frequency * 2 ** layer.octave;
            oscillator.detune.value = layer.detune;
            level.gain.value = layer.level / 100 / Math.max(1, layers.length) * 1.5;
            oscillator.connect(level).connect(envelope);
            audio.vibratoDepth.connect(oscillator.detune);
            oscillator.start(now);
            return oscillator;
        });
        return {oscillators, envelope, intensity};
    }

    /** Moves a sounding voice to a new intensity in about 15 ms, so fast changes stay free of clicks. */
    changeIntensity(voice, now, intensity) {
        const gain = voice.envelope.gain;
        voice.intensity = intensity;
        gain.cancelScheduledValues(now);
        gain.setValueAtTime(gain.value, now);
        gain.setTargetAtTime(intensity / 127 * 0.5, now, 0.015);
    }

    /** Fades a voice to silence in `seconds`, then stops its oscillators. */
    releaseVoice(voice, now, seconds) {
        const gain = voice.envelope.gain;
        gain.cancelScheduledValues(now);
        gain.setValueAtTime(gain.value, now);
        gain.linearRampToValueAtTime(0, now + Math.max(0.005, seconds));
        for (const oscillator of voice.oscillators) oscillator.stop(now + Math.max(0.005, seconds) + 0.05);
    }

    /** Leaving Hold mode releases every held note. */
    releaseAll(node, kwargs) {
        if (kwargs.hold) return;
        for (const entry of kwargs.held?.getNodes() ?? []) if (entry.value) node.SET(`.held.${entry.label}`, null);
    }

    /** Applies filter, volume, balance and vibrato while the knobs move. */
    updateSynth(_node, kwargs) {
        const audio = this.synthAudio;
        if (!audio) return;
        audio.filter.frequency.value = kwargs.cutoff;
        audio.filter.Q.value = kwargs.resonance;
        audio.volume.gain.value = kwargs.volume / 100;
        audio.panner.pan.value = (kwargs.balance ?? 0) / 100;
        audio.vibrato.frequency.value = kwargs.vibratoRate ?? 5;
        audio.vibratoDepth.gain.value = kwargs.vibratoDepth ?? 0;
    }

    /** Writes the scopes to Data while a note sounds, at most every FRAME_MS, for the last note played.
     * Waveform: SCOPE_PERIODS periods from a rising zero crossing, so the shape stays still, scaled to the note peak.
     * Harmonics: the level of harmonics 1 to HARMONICS relative to the strongest, from the analyser spectrum.
     * Lissajous: the same window against itself a quarter period later. */
    watchScope(node) {
        const audio = this.synthAudio;
        const waveform = new Float32Array(audio.analyser.fftSize);
        const spectrum = new Float32Array(audio.analyser.frequencyBinCount);
        const binWidth = audio.context.sampleRate / FFT_SIZE;
        let last = 0;
        let idle = false;
        const frame = time => {
            requestAnimationFrame(frame);
            if (time - last < FRAME_MS || !audio.scopeFrequency) return;
            last = time;
            const active = audio.context.currentTime < audio.activeUntil;
            if (!active && idle) return;
            idle = !active;
            audio.analyser.getFloatTimeDomainData(waveform);
            audio.analyser.getFloatFrequencyData(spectrum);
            const period = audio.context.sampleRate / audio.scopeFrequency;
            const length = Math.min(Math.round(period * SCOPE_PERIODS), waveform.length / 2);
            // The latest rising zero crossing that still leaves room for the window and the Lissajous quarter period.
            const quarter = Math.round(period / 4);
            let start = waveform.length - length - quarter - 1;
            while (start > 1 && !(waveform[start - 1] < 0 && waveform[start] >= 0)) start -= 1;
            const window = waveform.subarray(start, start + length);
            // The scale is the highest peak of the current note: the scopes shrink with the release
            // and return to 0 in silence.
            const peak = window.reduce((maximum, value) => Math.max(maximum, Math.abs(value)), 0);
            audio.scopePeak = Math.max(audio.scopePeak ?? 0, peak);
            const scale = audio.scopePeak > 1e-4 ? audio.scopePeak : 1;
            node.SET('.scope.waveform.samples', Array.from(window, value => value / scale));
            // X is the output, Y the output a quarter period later (SVG y grows downward).
            const points = [];
            for (let index = start; index < start + length && index + quarter < waveform.length; index += 1) {
                points.push(`${(waveform[index] / scale).toFixed(3)},${(-waveform[index + quarter] / scale).toFixed(3)}`);
            }
            node.SET('.scope.lissajous.points', points.join(' '));
            const levels = [];
            for (let harmonic = 1; harmonic <= HARMONICS; harmonic += 1) {
                const bin = Math.round(harmonic * audio.scopeFrequency / binWidth);
                let level = MINIMUM_DB;
                for (let index = Math.max(0, bin - 2); index <= Math.min(spectrum.length - 1, bin + 2); index += 1) level = Math.max(level, spectrum[index]);
                levels.push(level);
            }
            const strongest = Math.max(...levels);
            const loudness = peak / scale;
            node.SET('.scope.harmonics.samples', levels.map(level => strongest > MINIMUM_DB ? loudness * 10 ** ((level - strongest) / 20) : 0));
        };
        requestAnimationFrame(frame);
    }

    /** Writes the library tree under `.library`: a Factory section with one branch per category,
     * and a My sounds section.
     * `soundPaths` maps each tree path to its name and sound. */
    buildLibrary(node) {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
        const library = new Bag();
        this.soundPaths = {};
        const addSounds = (branch, path, sounds) => Object.entries(sounds).forEach(([name, sound], index) => {
            branch.setItem(`s${index}`, null, {caption: name});
            this.soundPaths[`${path}.s${index}`] = {name, sound};
        });
        const factory = new Bag();
        Object.entries(FACTORY_PRESETS).forEach(([category, sounds], index) => {
            const branch = new Bag();
            addSounds(branch, `factory.c${index}`, sounds);
            factory.setItem(`c${index}`, branch, {caption: category});
        });
        library.setItem('factory', factory, {caption: 'Factory', section: true});
        const mine = new Bag();
        addSounds(mine, 'saved', saved);
        library.setItem('saved', mine, {caption: 'My sounds', section: true});
        node.SET('.library', library);
    }

    /** Builds the library and selects Init saw. */
    listPresets(node) {
        this.buildLibrary(node);
        node.SET('.librarySelection', Object.keys(this.soundPaths).find(path => this.soundPaths[path].name === 'Init saw'));
    }

    /** Loads the sound selected in the library: every value goes under `.synth` and the widgets follow their bindings. */
    selectSound(node, kwargs) {
        const entry = this.soundPaths?.[kwargs.selection];
        if (!entry) return;
        const write = (path, value) => {
            if (value !== null && typeof value === 'object') {
                for (const [key, item] of Object.entries(value)) write(`${path}.${key}`, item);
            } else node.SET(path, value);
        };
        write('.synth', entry.sound);
        node.SET('.preset', entry.name);
        node.SET('.presetName', entry.name);
    }

    /** Saves the current sound under its name in localStorage, adds it to My sounds and selects it. */
    savePreset(node, kwargs) {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
        saved[kwargs.name] = kwargs.sound.asDict(false, false, true);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        this.buildLibrary(node);
        node.SET('.preset', kwargs.name);
        node.SET('.librarySelection', Object.keys(this.soundPaths).find(path => path.startsWith('saved.') && this.soundPaths[path].name === kwargs.name));
    }
}

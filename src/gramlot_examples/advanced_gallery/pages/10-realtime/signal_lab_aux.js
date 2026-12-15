const waves = {
    sine: x => Math.sin(2 * Math.PI * x),
    square: x => x < 0.5 ? 1 : -1,
    triangle: x => 1 - 4 * Math.abs(x - 0.5),
    saw: x => 2 * x - 1,
};

// The same generator and sample number always give the same noise on replay.
function noise(index, seed) {
    let n = Math.imul(index + 1, 0x9e3779b1) ^ Math.imul(seed, 0x85ebca6b);
    n = Math.imul(n ^ (n >>> 16), 0x7feb352d);
    n = Math.imul(n ^ (n >>> 15), 0x846ca68b);
    return ((n ^ (n >>> 16)) >>> 0) / 2147483648 - 1;
}

const generators = ['.a.params', '.b.params', '.c.params', '.d.params'];
const within = (x, min, max) => Number.isFinite(x) && x >= min && x <= max;
function validPreset(value) {
    return ['1', '2', '3', '4'].includes(value?.mix?.count) &&
        ['64', '128', '256', '512'].includes(value.mix.rate) &&
        ['sum', 'difference', 'product', 'mean'].includes(value.mix.operation) &&
        Number.isInteger(value.offset) && within(value.offset, 0, 99) &&
        generators.every(path => {
            const p = value[path];
            return p && typeof p.wave === 'string' && Object.hasOwn(waves, p.wave) && within(p.frequency, 0, 16) &&
                within(p.amplitude, 0, 1) && within(p.phase, 0, 360) && within(p.noise, 0, 0.5);
        });
}

const storageKey = slot => 'gramlot.signal-lab.v1.' + slot;

gramlot.addProxy('logic', {
    reading({params}) {
        const {frequency, amplitude, phase, noise} = params.asDict();
        return [frequency + ' Hz', 'Amp ' + amplitude.toFixed(2), phase + '°', 'Noise ' + noise.toFixed(2)].join('  ·  ');
    },

    waveSamples({params, rate, seed, offset}) {
        const {frequency, amplitude, wave, phase, noise: amount} = params.asDict();
        const size = Number(rate);
        const start = offset / 100;
        return Array.from({length: size}, (_, i) => {
            const cycle = frequency * (start + i / size) + phase / 360;
            return amplitude * waves[wave](cycle - Math.floor(cycle)) + amount * noise((Math.round(start * size) + i) % size, seed);
        });
    },

    mixSamples({operation, count, a, b, c, d}) {
        const sources = [a, b, c, d].slice(0, Number(count));
        // A rate change can arrive before all the source formulas have run.
        if (sources.some(samples => !samples || samples.length !== a.length)) return [];
        return a.map((value, i) => {
            for (let j = 1; j < sources.length; j++) {
                const next = sources[j][i];
                if (operation === 'product') value *= next;
                else if (operation === 'difference') value -= next;
                else value += next;
            }
            return operation === 'mean' ? value / sources.length : value;
        });
    },

    peak({samples}) {
        return Math.max(0, ...samples.map(Math.abs)).toFixed(3);
    },

    saveSignal(node, {slot}) {
        const snapshot = {mix: node.GET('.mix').asDict(), offset: node.GET('.offset')};
        for (const path of generators) snapshot[path] = node.GET(path).asDict();
        try {
            localStorage.setItem(storageKey(slot), JSON.stringify(snapshot));
            node.SET('.message', 'Saved slot ' + slot + ' in this browser.');
        } catch {
            node.SET('.message', 'Browser storage is unavailable. Settings were not saved.');
        }
    },

    restoreSignal(node, {slot}) {
        let saved;
        try {
            saved = JSON.parse(localStorage.getItem(storageKey(slot)));
        } catch {
            node.SET('.message', 'Cannot read this preset.');
            return;
        }
        if (!saved) {
            node.SET('.message', 'Slot ' + slot + ' is empty.');
            return;
        }
        if (!validPreset(saved)) {
            node.SET('.message', 'Invalid preset. Current settings kept.');
            return;
        }
        node.SET('.running', false);
        const mix = node.GET('.mix');
        for (const key of ['count', 'rate', 'operation']) mix.setItem(key, saved.mix[key]);
        for (const path of generators) {
            const params = node.GET(path);
            for (const key of ['frequency', 'amplitude', 'phase', 'wave', 'noise']) {
                params.setItem(key, saved[path][key]);
            }
        }
        node.SET('.offset', saved.offset);
        node.SET('.message', 'Restored slot ' + slot + ' at the saved position.');
    },
});

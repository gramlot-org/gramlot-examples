"""A one-second signal window. Each generator owns its parameters and samples."""
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Interactive signal laboratory'

    def main(self, root):
        lab = root.main(datapath='lab', class_='signal-lab')
        lab.h1(self.title)
        lab.p('Mix up to four signals. Move across a plot to compare the same instant on every trace.')
        bar = lab.formlet(col_min_width='8rem', class_='lab-bar')
        self.choice(bar, 'Generators', '^.mix.count', [('1', 'A'), ('2', 'A and B'), ('3', 'A to C'), ('4', 'A to D')])
        self.choice(bar, 'Operation', '^.mix.operation', [
            ('sum', 'Sum'), ('difference', 'Subtract from A'), ('product', 'Multiply'), ('mean', 'Average')])
        self.choice(bar, 'Samples / s', '^.mix.rate', [(str(n), str(n)) for n in (64, 128, 256, 512)])
        bar.checkbox(value='^.running', lbl='Time', label='Animate')
        lab.dataFormula('.step', '1 / Number(rate)', rate='^.mix.rate', _init=True)
        lab.dataFormula('.interval', 'running ? 0.1 : 0', running='^.running', _init=True)
        lab.dataController("this.SET('.offset', (offset + 1) % 100)", offset='=.offset', _timing='^.interval')
        sources = lab.div(class_='lab-sources')
        for index, name in enumerate('ABCD'):
            self.generator(sources.section(datapath=f'.{name.lower()}', class_='lab-card',
                                           hidden=f'^lab.mix.count:=Number({{}}) <= {index}'), name, index + 1)
        lab.dataFormula('.result.samples', func='mixSamples', operation='^.mix.operation', count='^.mix.count',
                        a='^.a.samples', b='^.b.samples', c='^.c.samples', d='^.d.samples', _init=True)
        result = lab.section(datapath='.result', class_='lab-card lab-result')
        heading = result.div(class_='lab-head')
        heading.h2('Mixed signal')
        heading.span('^.peak', mask='Peak  {}', class_='lab-peak')
        result.dataFormula('.peak', func='peak', samples='^.samples', _init=True)
        self.plot(result, '190px')
        presets = lab.div(class_='lab-presets')
        self.choice(presets, 'Preset', '^.slot', [(str(n), f'Slot {n}') for n in (1, 2, 3)])
        presets.button('Save', fire='.save')
        presets.button('Restore', fire='.restore')
        presets.span('^.message', role='status')
        lab.dataController(func='saveSignal', _fired='^.save', slot='=.slot')
        lab.dataController(func='restoreSignal', _fired='^.restore', slot='=.slot')

    def choice(self, parent, label, path, options):
        selector = parent.select(lbl=label, value=path)
        for value, caption in options:
            selector.option(caption, value=value)

    def generator(self, pane, name, seed):
        header = pane.div(class_='lab-head')
        caption = header.div()
        caption.h2(f'Signal {name}')
        caption.span('^.summary', class_='lab-reading')
        pane.dataFormula('.summary', func='reading', params='^.params', _init=True)
        self.choice(header, 'Waveform', '^.params.wave', [
            ('sine', 'Sine'), ('square', 'Square'), ('triangle', 'Triangle'), ('saw', 'Sawtooth')])
        knobs = pane.formlet(columns=2, class_='lab-knobs')
        for label, path, maximum, step in [('Frequency (Hz)', '^.params.frequency', 16, 1),
                                          ('Amplitude', '^.params.amplitude', 1, 0.05),
                                          ('Phase (°)', '^.params.phase', 360, 15),
                                          ('Noise', '^.params.noise', 0.5, 0.05)]:
            knobs.horizontalSlider(lbl=label, value=path, min=0, max=maximum, step=step, live=True, showValue=True)
        pane.dataFormula('.samples', func='waveSamples', params='^.params', seed=seed,
                         rate='^lab.mix.rate', offset='^lab.offset', _init=True)
        self.plot(pane, '150px', sampleMin=-1.5, sampleMax=1.5)

    def plot(self, pane, height, **scale):
        pane.chartView(engine='uplot', chartType='line', rowMode='samples', storepath='.samples',
                       captionField='seconds', valueFields='level', sampleStep='^lab.step',
                       seriesOptions='^.styles', engineOptions='^lab.cursor', legend=False,
                       width='100%', height=height, **scale)

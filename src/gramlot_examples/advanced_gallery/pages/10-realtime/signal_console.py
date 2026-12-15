"""A second Page drives the laboratory through four shared Data paths."""
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Signal remote control'

    def main(self, root):
        pane = root.main(datapath='lab', padding='12px')
        pane.h1(self.title)
        pane.p('Drive the lab below. Its own controls still work. The console sends changes in one direction and reads back the mixed peak.')
        bar = pane.formlet(col_min_width='9rem')
        bar.horizontalSlider(lbl='A frequency (Hz)', value='^.a.params.frequency', min=0, max=16,
                             step=1, showValue=True, live=True)
        bar.horizontalSlider(lbl='B phase (°)', value='^.b.params.phase', min=0, max=360,
                             step=15, showValue=True, live=True)
        mode = bar.select(lbl='Operation', value='^.mix.operation')
        for key, label in [('sum', 'Sum'), ('difference', 'Subtract from A'), ('product', 'Multiply'), ('mean', 'Average')]:
            mode.option(label, value=key)
        bar.checkbox(value='^.running', lbl='Time', label='Animate')
        pane.p('^.readback', mask='Peak reported by the lab  {}', role='status')
        pane.iframe(id='instrument', src='./signal_lab?wrapper=data', title='Interactive signal laboratory',
                    copy_paths='lab.a.params.frequency,lab.b.params.phase,lab.mix.operation,lab.running',
                    width='100%', height='860px', border='0')
        pane.dataSubscriber('.readback', 'lab.result.peak', iframe='instrument')

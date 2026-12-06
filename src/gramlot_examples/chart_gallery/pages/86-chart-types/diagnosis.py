from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Charts · When a chart cannot be drawn'

    def main(self, root):
        pane = root.main(datapath='diagnosis', padding='12px 20px')
        controls = pane.formlet(col_min_width='12rem', gap='12px', margin_bottom='12px')
        close = controls.select(id='diagnosis-close', lbl='Close column', value='^.close')
        for value, caption in (('close', 'Close'), ('volume', 'Volume'), ('', 'None')):
            close.option(caption, value=value)
        measures = controls.select(id='diagnosis-measures', lbl='Bar measures', value='^.measures')
        for value, caption in (('open,close', 'Open and close'), ('volume', 'Volume'), ('', 'None')):
            measures.option(caption, value=value)
        row = pane.formlet(col_min_width='20rem', gap='12px')
        row.div(height='340px').chartCandlestick(engine='echarts', captionField='day', open='open', high='high', low='low',
                                                 close='^.close', storepath='.rows', rowMode='values',
                                                 seriesOptions='^.options', height='100%', min_width=0)
        row.div(height='340px').chartBar(engine='echarts', captionField='day', measures='^.measures', storepath='.rows',
                                         rowMode='values', seriesOptions='^.options', height='100%', min_width=0)

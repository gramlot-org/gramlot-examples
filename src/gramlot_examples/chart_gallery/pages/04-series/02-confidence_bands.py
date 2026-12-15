from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Charts · Confidence bands'

    def main(self, root):
        pane = root.main(datapath='interval', padding='12px 20px')
        pane.p('Compare the interval at steps 2 and 7. Turn off the shading to see the two bounds.')
        controls = pane.formlet(columns=1)
        choice = controls.select(lbl='Interval shading', value='^.options.bands.range.fill')
        choice.option('Shaded', value='#15877c40')
        choice.option('Outline only', value='transparent')
        pane.chartView(engine='uplot', chartType='line', storepath='.rows', rowMode='values',
                       captionField='step', valueFields='upper,lower,estimate',
                       seriesOptions='^.styles', engineOptions='^.options',
                       height='340px', width='100%')

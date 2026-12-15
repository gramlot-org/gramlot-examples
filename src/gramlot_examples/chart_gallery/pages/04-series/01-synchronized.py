from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Charts · Synchronized charts'

    def main(self, root):
        pane = root.main(datapath='paired', padding='12px 20px')
        pane.p('Move over either plot and compare the two readings at second 6.')
        controls = pane.formlet(columns=1)
        choice = controls.select(lbl='Cursor tracking', value='^.peer.syncKey')
        choice.option('Linked', value='run')
        choice.option('Separate', value='separate')
        pane.chartView(engine='uplot', chartType='line', storepath='.rows', rowMode='values',
                       captionField='second', valueFields='speed',
                       seriesOptions='^.styles', engineOptions='^.options',
                       height='230px', width='100%')
        pane.chartView(engine='uplot', chartType='line', storepath='.rows', rowMode='values',
                       captionField='second', valueFields='power',
                       seriesOptions='^.styles', engineOptions='^.peer',
                       height='230px', width='100%')

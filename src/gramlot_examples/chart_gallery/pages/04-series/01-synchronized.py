from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Charts · Synchronized charts'

    def main(self, root):
        pane = root.main(datapath='paired', padding='12px 20px')
        pane.p('Move over either plot and compare the two readings at second 6.')
        pane.dataFormula(result_path='.choices', formula="'run:' + first + ',separate:' + second",
                         first='Linked::[en]', second='Separate::[en]', _init=True)
        controls = pane.formlet(columns=1)
        controls.filteringSelect(lbl='Cursor tracking', value='^.peer.syncKey', values='^.choices', validate_notnull=True)
        pane.chartView(engine='uplot', chartType='line', storepath='.rows', rowMode='values',
                       captionField='second', valueFields='speed',
                       seriesOptions='^.styles', engineOptions='^.options',
                       height='230px', width='100%')
        pane.chartView(engine='uplot', chartType='line', storepath='.rows', rowMode='values',
                       captionField='second', valueFields='power',
                       seriesOptions='^.styles', engineOptions='^.peer',
                       height='230px', width='100%')

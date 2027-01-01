from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Charts · Confidence bands'

    def main(self, root):
        pane = root.main(datapath='interval', padding='12px 20px')
        pane.p('Compare the interval at steps 2 and 7. Turn off the shading to see the two bounds.')
        pane.dataFormula(result_path='.choices', formula="'#15877c40:' + first + ',transparent:' + second",
                         first='Shaded::[en]', second='Outline only::[en]', _init=True)
        controls = pane.formlet(columns=1)
        controls.filteringSelect(lbl='Interval shading', value='^.options.bands.range.fill', values='^.choices', validate_notnull=True)
        pane.chartView(engine='uplot', chartType='line', storepath='.rows', rowMode='values',
                       captionField='step', valueFields='upper,lower,estimate',
                       seriesOptions='^.styles', engineOptions='^.options',
                       height='340px', width='100%')

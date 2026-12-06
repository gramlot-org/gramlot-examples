from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Charts · Funnel'

    def main(self, root):
        pane = root.main(datapath='funnel', padding='12px 20px')
        row = pane.formlet(col_min_width='20rem', gap='12px')
        self.table(row)
        self.chart(row.div(height='420px'))

    def table(self, parent):
        frame = parent.frameGrid(storepath='.rows', rowMode='values', height='420px')
        columns = frame.grid.struct()
        columns.column('stage', name='Stage', width='50%')
        columns.column('deals', name='Deals', width='50%', dtype='L', edit=True)

    def chart(self, parent):
        parent.chartFunnel(engine='echarts', captionField='stage', measure='deals', storepath='.rows',
                           rowMode='values', seriesOptions='^.options',
                           height='100%', min_width=0)

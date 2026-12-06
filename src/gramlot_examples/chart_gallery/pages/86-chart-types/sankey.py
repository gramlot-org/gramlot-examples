from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Charts · Sankey'

    def main(self, root):
        pane = root.main(datapath='sankey', padding='12px 20px')
        row = pane.formlet(col_min_width='20rem', gap='12px')
        self.table(row)
        self.chart(row.div(height='420px'))

    def table(self, parent):
        frame = parent.frameGrid(storepath='.rows', rowMode='values', height='420px')
        columns = frame.grid.struct()
        columns.column('source', name='From', width='34%', edit=True)
        columns.column('target', name='To', width='34%', edit=True)
        columns.column('amount', name='Amount', width='32%', dtype='L', edit=True)

    def chart(self, parent):
        parent.chartSankey(engine='echarts', captionField='source', secondCaptionField='target', measure='amount',
                           storepath='.rows', rowMode='values', seriesOptions='^.options',
                           height='100%', min_width=0)

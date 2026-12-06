from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Charts · Heatmap'

    def main(self, root):
        pane = root.main(datapath='heatmap', padding='12px 20px')
        row = pane.formlet(col_min_width='20rem', gap='12px')
        self.table(row)
        self.chart(row.div(height='420px'))

    def table(self, parent):
        frame = parent.frameGrid(storepath='.rows', rowMode='values', height='420px')
        columns = frame.grid.struct()
        columns.column('day', name='Day', width='34%')
        columns.column('hour', name='Hour', width='33%')
        columns.column('events', name='Events', width='33%', dtype='L', edit=True)

    def chart(self, parent):
        parent.chartHeatmap(engine='echarts', captionField='day', secondCaptionField='hour', measure='events',
                            storepath='.rows', rowMode='values', seriesOptions='^.options',
                            height='100%', min_width=0)

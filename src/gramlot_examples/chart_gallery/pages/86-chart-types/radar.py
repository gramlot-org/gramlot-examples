from gramlot_examples.gallery import GalleryPage

CRITERIA = (
    ('speed', 'Speed'),
    ('battery', 'Battery'),
    ('camera', 'Camera'),
    ('screen', 'Screen'),
    ('price', 'Value for money'),
)


class Page(GalleryPage):
    title = 'Charts · Radar'

    def main(self, root):
        pane = root.main(datapath='radar', padding='12px 20px')
        row = pane.formlet(col_min_width='20rem', gap='12px')
        self.table(row)
        self.chart(row.div(height='420px'))

    def table(self, parent):
        frame = parent.frameGrid(storepath='.rows', rowMode='values', height='420px')
        columns = frame.grid.struct()
        columns.column('product', name='Product', width='22%')
        for code, caption in CRITERIA:
            columns.column(code, name=caption, width='15.6%', dtype='L', edit=True)

    def chart(self, parent):
        parent.chartRadar(engine='echarts', captionField='product', storepath='.rows',
                          rowMode='values', seriesOptions='^.options',
                          measures=','.join(code for code, _ in CRITERIA), height='100%', min_width=0)

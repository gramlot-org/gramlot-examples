from gramlot_examples.gallery import GalleryPage

FIELDS = (
    ('open', 'Open'),
    ('high', 'High'),
    ('low', 'Low'),
    ('close', 'Close'),
)


class Page(GalleryPage):
    title = 'Charts · Candlestick'

    def main(self, root):
        pane = root.main(datapath='candlestick', padding='12px 20px')
        row = pane.formlet(col_min_width='20rem', gap='12px')
        self.table(row)
        self.chart(row.div(height='420px'))

    def table(self, parent):
        frame = parent.frameGrid(storepath='.rows', rowMode='values', height='420px')
        columns = frame.grid.struct()
        columns.column('day', name='Day', width='28%', dtype='D')
        for code, caption in FIELDS:
            columns.column(code, name=caption, width='18%', dtype='R', edit=True)

    def chart(self, parent):
        parent.chartCandlestick(engine='echarts', captionField='day', open='open', high='high', low='low', close='close',
                                storepath='.rows', rowMode='values', seriesOptions='^.options',
                                height='100%', min_width=0)

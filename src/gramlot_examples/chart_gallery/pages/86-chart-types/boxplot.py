from gramlot_examples.gallery import GalleryPage

FIELDS = (
    ('minimum', 'Min'),
    ('q1', 'Q1'),
    ('median', 'Median'),
    ('q3', 'Q3'),
    ('maximum', 'Max'),
)


class Page(GalleryPage):
    title = 'Charts · Boxplot'

    def main(self, root):
        pane = root.main(datapath='boxplot', padding='12px 20px')
        row = pane.formlet(col_min_width='20rem', gap='12px')
        self.table(row)
        self.chart(row.div(height='420px'))

    def table(self, parent):
        frame = parent.frameGrid(storepath='.rows', rowMode='values', height='420px')
        columns = frame.grid.struct()
        columns.column('group', name='Group', width='25%')
        for code, caption in FIELDS:
            columns.column(code, name=caption, width='15%', dtype='L', edit=True)

    def chart(self, parent):
        parent.chartBoxplot(engine='echarts', captionField='group', min='minimum', q1='q1', median='median', q3='q3',
                            max='maximum', storepath='.rows', rowMode='values', seriesOptions='^.options',
                            height='100%', min_width=0)

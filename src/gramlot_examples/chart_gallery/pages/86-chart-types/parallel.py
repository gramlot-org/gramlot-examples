from gramlot_examples.gallery import GalleryPage

AXES = (
    ('power', 'Power (hp)'),
    ('weight', 'Weight (kg)'),
    ('accel', '0-100 km/h (s)'),
    ('mpg', 'Consumption (l/100 km)'),
    ('price', 'Price (k)'),
)


class Page(GalleryPage):
    title = 'Charts · Parallel coordinates'

    def main(self, root):
        pane = root.main(datapath='parallel', padding='12px 20px')
        pane.div(height='360px', margin_bottom='12px').chartParallel(
            engine='echarts', captionField='car', storepath='.rows', rowMode='values',
            seriesOptions='^.options', measures=','.join(code for code, _ in AXES), height='100%', min_width=0)
        self.table(pane)

    def table(self, parent):
        frame = parent.frameGrid(storepath='.rows', rowMode='values', height='260px')
        columns = frame.grid.struct()
        columns.column('car', name='Car', width='16%')
        for code, caption in AXES:
            columns.column(code, name=caption, width='16.8%', dtype='R' if code in ('accel', 'mpg') else 'L', edit=True)

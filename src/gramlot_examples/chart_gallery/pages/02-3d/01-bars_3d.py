from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        frame = root.frameGrid(datapath='report', storepath='.rows', rowMode='values',
                               searchOn=True, chart='bar3D', chart_engine='echarts',
                               chart_captionField='region', height='340px', chart_secondCaptionField='quarter')
        columns = frame.grid.struct()
        columns.column('region', name='Region', width='150px')
        columns.column('quarter', name='Quarter', width='150px')
        columns.column('revenue', name='Revenue', width='150px', dtype='N')

from gramlot_examples.gallery import GalleryPage

from gramlot_examples.chart_gallery.chart_branch_editor import branch_editor


class Page(GalleryPage):
    title = 'Charts · Sunburst'

    def main(self, root):
        pane = root.main(datapath='sunburst', padding='12px 20px')
        row = pane.formlet(col_min_width='20rem', gap='12px')
        branch_editor(row)
        self.chart(row.div(height='460px'))

    def chart(self, parent):
        parent.chartSunburst(engine='echarts', captionField='name', measure='amount', storepath='.budget',
                             rowMode='attributes', seriesOptions='^.options',
                             height='100%', min_width=0)

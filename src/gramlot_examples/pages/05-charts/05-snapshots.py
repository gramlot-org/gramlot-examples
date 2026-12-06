from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        root.chartPane(storepath="sales.rows", configpath="sales.chart",
                       id="sales-chart", height="560px")

from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        form = root.formlet(datapath="review", columns=1, max_width="24rem")
        form.horizontalSlider(lbl="Number of stars", value="^.limit", default=5,
                              min=1, max=10, step=1, thin=True, showValue=True, live=True)
        form.starRating(lbl="Your rating", value="^.score", max="^.limit", default=3, live=True)
        form.p("^.score", mask="Rating: {}", role="status")

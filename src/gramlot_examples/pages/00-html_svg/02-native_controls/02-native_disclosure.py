from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        for question, answer in (
            ("What is Source?", "A declarative tree describing the page."),
            ("Can a page contain SVG?", "Yes. The SVG dialect nests under an HTML Source node."),
        ):
            details = root.details(class_="card")
            details.summary(question)
            details.p(answer)
        measures = root.section(class_="card stack")
        measures.h2("Measured values")
        measures.html_label("Preparation: 70%", for_="preparation")
        measures.progress(id="preparation", value=70, max=100)
        measures.html_label("Quality score: 8 of 10", for_="quality")
        measures.meter(id="quality", min=0, max=10, low=4, high=8, optimum=10, value=8)

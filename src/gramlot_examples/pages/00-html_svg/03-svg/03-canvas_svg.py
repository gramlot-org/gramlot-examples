from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        canvas = root.canvasSvg(height="350px", width="100%")
        svg = canvas.svg(movable=True, width=600, height=280, style="max-inline-size:none", viewBox="0 0 600 280")
        svg.line(moveFrom="A", moveTo="B", x1=90, y1=80, x2=260, y2=80,
                 stroke="slategray", stroke_width=2)
        svg.path(moveFrom="B", moveTo="C", d="M260 80 C390 80 390 200 510 200",
                 stroke="slategray", stroke_width=2, fill="none")

        for key, parent, x, y in [("A", None, 90, 80), ("B", "A", 260, 80), ("C", "B", 510, 200)]:
            node = svg.g(movable=True, moveId=key, moveParent=parent, transform=f"translate({x} {y})")
            node.circle(r=26, fill="teal")
            node.text(key, text_anchor="middle", y=5, fill="white")

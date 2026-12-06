from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="drawing")

        work = pane.formlet(col_min_width="22rem")
        controls = work.formlet(class_="card")
        controls.horizontalSlider(lbl="Radius", min=5, max=80, live=True, default=40, id="radius", value="^.radius")
        controls.colorpicker(lbl="Circle fill", default="#ffc400", id="fill", value="^.fill")
        controls.horizontalSlider(lbl="Bar width", min=10, max=260, live=True, default=160, id="width", value="^.width")
        controls.colorpicker(lbl="Bar fill", default="#456bc4", id="bar", value="^.bar")
        figure = work.figure(class_="card")
        art = figure.svg(viewBox="0 0 480 200", role="img", aria_label="A circle and a bar", class_="example-art")
        art.circle(cx=100, cy=100, r="^.radius", fill="^.fill", id="circle")
        art.rect(x=200, y=80, height=40, rx=6, width="^.width", fill="^.bar", id="bar-shape")
        art.text("^.radius", x=100, y=190, text_anchor="middle", fill="currentColor", id="radius-label")
        figure.figcaption("The circle and the bar read their geometry and paint from the Data.")

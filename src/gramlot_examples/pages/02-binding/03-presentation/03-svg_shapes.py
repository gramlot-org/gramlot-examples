from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="shapes")
        work = pane.formlet(col_min_width="22rem")
        controls = work.formlet(class_="card")
        controls.horizontalSlider(lbl="Rectangle width", min=20, max=95, live=True, id="width", value="^.width")
        controls.horizontalSlider(lbl="Circle radius", min=10, max=45, live=True, id="radius", value="^.radius")
        controls.horizontalSlider(lbl="Ellipse height", min=10, max=45, live=True, id="ry", value="^.ry")
        controls.horizontalSlider(lbl="Stroke width", min=1, max=14, live=True, id="stroke", value="^.stroke")
        controls.colorpicker(lbl="Triangle color", default="#456bc4", id="triangle", value="^.triangle")
        controls.textbox(lbl="Label", default="rectangle · circle · ellipse · line · polyline · polygon", id="label", live=True, value="^.label")
        figure = work.figure(class_="card")
        art = figure.svg(viewBox="0 0 480 200", role="img", aria_labelledby="shapes-title", class_="example-art")
        art.title("Six geometric shapes", id="shapes-title")
        art.rect(x=15, y=20, width="^.width", height=75, rx=14, fill="var(--gramlot-action)", id="rect", default_width=95)
        art.circle(cx=172, cy=58, r="^.radius", fill="var(--gramlot-warning)", id="circle", default_r=38)
        art.ellipse(cx=263, cy=58, rx=26, ry="^.ry", fill="var(--gramlot-selected)", stroke="var(--gramlot-action)", stroke_width=2, id="ellipse", default_ry=38)
        art.line(x1=294, y1=20, x2=315, y2=98, stroke="currentColor", stroke_width="^.stroke", stroke_linecap="round", default_stroke_width=7)
        art.polyline(points="325,95 345,25 365,70 385,25 405,95", fill="none", stroke="var(--gramlot-success)",
                     stroke_width="^.stroke", stroke_linejoin="round", id="polyline")
        art.polygon(points="430,95 450,20 470,95", fill="^.triangle", id="polygon")
        art.text("^.label", x=18, y=150, fill="currentColor", font_size=17, id="caption")
        figure.figcaption("The shape attributes are pointers into the Data.")

from gramlot_examples.gallery import GalleryPage

class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="look")

        work = pane.formlet(col_min_width="22rem")
        controls = work.formlet(class_="card")
        controls.checkbox(label="visible", id="show", value="^.show")
        controls.checkbox(label="hidden", id="hide", value="^.hide")
        controls.colorpicker(lbl="Text color", id="color", value="^.color")
        controls.colorpicker(lbl="Background color", id="background", value="^.background")
        controls.filteringSelect(lbl="Class", values="card,card status status--success,card status status--warning", id="tone", value="^.tone")
        controls.filteringSelect(lbl="Font size", values="1rem,1.5rem,2rem", id="size", value="^.size")
        controls.filteringSelect(lbl="Corners (rounded)", values="0,8px,24px", id="radius", value="^.radius")
        controls.textbox(lbl="Style", default="border: 4px dashed #ffc400", id="style", value="^.style")
        stage = work.div(class_="stack")
        stage.div("A styled box", id="box", class_="^.tone", style="^.style",
                  color="^.color", background_color="^.background", font_size="^.size",
                  rounded="^.radius", padding="1rem", visible="^.show", hidden="^.hide", default_background_color='#456bc4', default_class_='card', default_color='#ffffff', default_font_size='1.5rem', default_hidden=False, default_rounded='8px', default_visible=True)
        stage.p("This line follows the box.", class_="muted")

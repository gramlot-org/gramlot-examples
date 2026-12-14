from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        main_content = root.main(node_label="main_content", class_="example-page stack")
        heading = main_content.h1("Editable heading", node_label="heading")
        self.workspace(main_content, heading)
        self.motion(main_content)

    def workspace(self, main_content, heading):
        work = main_content.section(node_label="work", class_="card stack")
        work.h2("Build a list live")
        toolbar = work.menu(presentation="bar")
        items = work.ul(node_label="items", class_="live-items")
        for title in ("Explore the Source", "Try a live change"):
            items.li(title, class_="card")

        toolbar.menuline(caption="Add item", items=items,
                         action="this.builder.wrapSource(items).li('A new item', {class: 'card'})")
        toolbar.menuline(caption="Remove last", items=items,
                         action="const last = items.value.getNodes().at(-1); if (last) items.value.popNode(last.label)")
        toolbar.menuline(caption="Clear list", items=items, action="items.value.clear()")
        toolbar.menuline(caption="Change heading", heading=heading, action="heading.setValue('Source is alive!')")

    def motion(self, main_content):
        motion = main_content.section(node_label="motion", class_="card stack")
        motion.h2("An animated Source attribute")
        motion.dataController(func="animate", _timing=0.05)
        scene = motion.svg(node_label="scene", viewBox="0 0 320 100", role="img", aria_label="A circle moving from side to side")
        scene.line(x1=30, y1=50, x2=290, y2=50, stroke="var(--gramlot-action)", stroke_width=2)
        ball = scene.circle(node_label="ball", cx=160, cy=50, r=16, fill="var(--gramlot-action)")
        toolbar = motion.menu(presentation="bar")
        toolbar.menuline(caption="Change ball color", ball=ball,
                         action="ball.setAttr({fill: 'var(--gramlot-warning)'})")
        toolbar.menuline(caption="Remove animation", motion=motion, action="motion.parentBag.popNode(motion.label)")

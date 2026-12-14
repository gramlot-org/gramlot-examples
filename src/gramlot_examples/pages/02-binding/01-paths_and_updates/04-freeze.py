from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="board")
        actions = pane.menu(presentation="bar")
        for label, method in (("Freeze", "freeze"), ("Increment Data count", "add"),
                              ("Remove last item", "removeLast"), ("Thaw", "thaw")):
            actions.menuline(caption=label, id=method, action=method)
        pane.p("^.frozen", id="frozen", mask="Structural updates frozen: {}", class_="muted")

        board = pane.section(nodeId="board", class_="card stack")
        board.h2("A branch that can be frozen")
        board.p("^.count", id="count")
        items = board.ul(nodeId="items", id="items")
        for number in (1, 2, 3):
            items.li(f"Item {number}")

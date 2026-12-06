from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    devices = ("desktop", "tablet", "phone")

    def main(self, root):
        content = root.main(class_="example-page stack", datapath="rowActionsDemo")
        content.h2("Act on a row without selecting it")
        tree = content.tree(
            storepath=".nodes",
            labelAttribute="caption",
            hideValues=True,
            selectedPath="^.selected",
            id="row-actions-tree",
            class_="row-actions-demo-tree",
        )
        actions = tree.rowActions(position="end", actionState="presentRowAction")
        actions.button(
            icon="info", rowAction="inspect", action="inspectRow", id="inspect-row"
        )
        more = actions.dropDownButton("More", action="inspectRow", id="row-more")
        more.menu().menuline(caption="Record row path", code="record").dataController(
            func="recordRow"
        )

        results = content.formlet(columns=3, col_min_width="10rem")
        results.code("^.selected", lbl="Selected path", id="selected-row-path")
        results.code("^.acted", lbl="Last acted-on path", id="acted-row-path")
        results.div("^.message", lbl="Last action", id="row-action-message")

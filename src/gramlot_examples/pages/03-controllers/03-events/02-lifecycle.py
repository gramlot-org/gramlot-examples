from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="lifecycle")
        actions = pane.menu(presentation="bar")
        for label, method in (("Freeze", "freeze"), ("Thaw", "thaw"),
                              ("Inspect Source and DOM", "inspect"), ("Remove branch", "remove")):
            actions.menuline(caption=label, id=method, action=method)
        facts = pane.formlet(columns=3, col_min_width="12rem")
        for label, key in (("Hook trace", "trace"), ("Data ticks", "ticks"), ("Lookup", "lookup")):
            facts.div(f"^.{key}", lbl=label, id=key)
        observed = pane.groupBox(lbl="Observed branch", nodeId="observed", id="observed")
        observed.p("^.ticks", id="branch-ticks")
        for hook, stage in (("_init", "init"), ("_onBuilt", "built"), ("_onStart", "start")):
            observed.dataController(func="record", stage=stage, **{hook: True})
        observed.dataController(func="tick", _timing=1, _onStart=True)

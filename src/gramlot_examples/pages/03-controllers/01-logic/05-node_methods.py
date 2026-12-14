from gramlot_examples.gallery import GalleryPage

ACTIONS = (
    ("SET: add 1", "set", "this.SET('.value', this.GET('.value') + 1)"),
    ("PUT: add 10 silently", "put", "this.PUT('.value', this.GET('.value') + 10)"),
    ("FIRE 'now'", "fire", "this.FIRE('.ping', 'now')"),
    ("FIRE_AFTER 'later', 1 s", "fire-after", "this.FIRE_AFTER('.ping', 'later', 1000)"),
)


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="methods")
        actions = pane.menu(presentation="bar")
        for label, key, script in ACTIONS:
            actions.menuline(caption=label, action=script, id=key)

        result = pane.section(class_="card stack")
        facts = result.formlet(columns=2, col_min_width="12rem")
        for label, pointer, key in (("value (^.value)", "^.value", "value"),
                                    ("Changes notified", "^.notified", "notified"),
                                    ("Pings received", "^.pings", "pings"),
                                    ("Last ping", "^.last", "last")):
            facts.div(pointer, lbl=label, id=key)
        result.button("GET value", action="this.SET('.read', this.GET('.value'))", id="get")
        result.p("^.read", id="read", class_="muted")

        pane.dataController("this.SET('.notified', notified + 1)", value="^.value", notified="=.notified")
        pane.dataController("this.SET('.pings', pings + 1); this.SET('.last', ping)", ping="^.ping",
                            pings="=.pings")

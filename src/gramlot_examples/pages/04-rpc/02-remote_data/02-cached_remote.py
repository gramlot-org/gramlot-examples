from gramlot_examples.gallery import GalleryPage
from gramlot import source

PRODUCTS = {
    "lamp": {"name": "Lamp", "category": "lighting"},
    "spot": {"name": "Spotlight", "category": "lighting"},
    "chair": {"name": "Chair", "category": "seating"},
}
RULES = {"lighting": "Ships in two days, bulbs not included.", "seating": "Ships in a week, assembly required."}
ON_REMOTE = "this.SET('mounts', (this.GET('mounts') ?? 0) + 1); this.SET('status', 'Mounted the ' + category + ' rules')"


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack")
        pane.html_label("Product", for_="product")
        choice = pane.select(id="product", value="^current", default='products.lamp')
        for key, product in PRODUCTS.items():
            choice.option(product["name"], value=f"products.{key}")

        card = pane.article(datapath="^current", class_="card stack")
        card.h2("^.name", id="name")
        rules = card.div("Waiting for the server", id="rules")
        rules.remote("rules", category="^.category", _cachedRemote=True, _onRemote=ON_REMOTE)

        facts = pane.formlet(columns=2, col_min_width="12rem")
        for label, key in (("Mounted fragments", "mounts"), ("Status", "status")):
            facts.div(f"^{key}", lbl=label, id=key)


    @source
    def rules(self, root, category, **kwargs):
        root.p(RULES[category], id="rule")

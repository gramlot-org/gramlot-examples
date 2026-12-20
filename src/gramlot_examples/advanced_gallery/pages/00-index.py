from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Advanced gallery'

    def main(self, root):
        pane = root.main(padding="24px", class_="gallery-directory-page")
        pane.h1(self.title)
        pane.p('Open OptionsPane to edit a sample repository profile, browse nested settings and keep a draft while switching sections.')
        pane.p('Mix waves in Interactive signal laboratory. Open Signal remote control to change the instrument from another page and read back its peak.')
        pane.p('Start with Bidirectional Bag binding to keep two views in sync. Publish a customer request shows how to ask the server for a single result. The other PageStore lessons connect pages and frames.')
        pane.p('Try Echo and interactive replies for a conversation, or open System monitor to explore live data. These examples and the PageStore lessons require a WebSocket connection. Run them with Kajenn or Uvicorn.')
        pane.p('AI chat with images and Visual editor with assistant also need a configured AI provider.')

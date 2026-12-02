from gramlot import Page as BasePage

class Page(BasePage):
    title = 'Editors'
    def main(self, root):
        pane = root.main(class_="example-page stack", padding="24px")
        pane.h1(self.title)
        pane.p('Edit a whole document rather than a single field: source code, HTML, Markdown and Typst. Compare source editing, preview and rich text while keeping one shared draft.')
        pane.p('Open Tools for the Live Source playground and visual editor.')

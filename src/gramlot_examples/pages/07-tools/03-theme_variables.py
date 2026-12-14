from gramlot import Page as BasePage


class Page(BasePage):
    def main(self, root):
        pane = root.main(datapath="variables", class_="page stack")
        pane.h1("Theme CSS variables")
        pane.p("Double-click a Value cell or press F2 to edit it. Changes preview on this page until you reload.")
        pane.cssVariableEditor(height="78dvh")

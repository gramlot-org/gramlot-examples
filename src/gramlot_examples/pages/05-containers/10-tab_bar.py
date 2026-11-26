"""Keep a draft open while moving its tab in and out of a workspace."""
from gramlot import Page as BasePage


class Page(BasePage):
    devices = ("desktop", "tablet", "phone")

    def main(self, root):
        workspace = root.main(class_="example-page stack", datapath="workspace")
        workspace.p("Write a draft, then drag the Draft title below the strip. "
                    "Close the floating window to dock it again.")
        workspace.horizontalSlider(lbl="Unread messages", value="^.unread", default=3,
                                   min=0, max=9, step=1, live=True, width="12rem")

        tabs = workspace.tabContainer(tabMode="tabBar", width="100%", max_width="26rem",
                                      height="16rem", border="1px solid var(--gramlot-border-control)")
        draft = tabs.contentPane(pageName="draft", title="Draft", detachable=True, padding="12px")
        draft.textBoxArea(lbl="Draft message", value="^.draft", live=True, rows=4, width="100%")
        inbox = tabs.contentPane(pageName="inbox", title="Inbox", badge="^.unread", padding="12px")
        inbox.p("Move the slider to change the unread count on this tab.")
        for name, title in (("notes", "Notes"), ("tasks", "Tasks"),
                            ("calendar", "Calendar"), ("archive", "Archive")):
            panel = tabs.contentPane(pageName=name, title=title, closable=True, padding="12px")
            panel.p(f"Close {title} to make more room in the strip.")

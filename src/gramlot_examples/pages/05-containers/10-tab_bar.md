# Detach and dock a tab

Write a sentence in **Draft**. Grab the tab title and drag it sideways to change its position. Drag the title more than 24 pixels above or below the strip and release. Draft now floats inside the page. Its button disappears from both the strip and the **»** menu. Close the floating window to dock Draft in its place. Your sentence is still there.

The example uses the same `tabContainer(tabMode="tabBar")` as the IndexPage. Each child supplies its title and page name. Draft opts into dragging out with `detachable=True`. Inbox binds its badge to `^.unread`. Move the slider and watch the count change.

Open **»** to select a tab that does not fit. Try closing Notes, Tasks, Calendar and Archive using the close button on each tab. With just Draft and Inbox left, detach Draft again. The strip collapses while Inbox is the only docked panel and returns when you dock Draft.

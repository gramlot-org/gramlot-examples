# Detach and dock a tab

Gallery key `tab-bar`. The Python and JavaScript Page classes author a `tabContainer` with `tabMode="tabBar"`. Draft sets `detachable=True`. Drag its title along the strip to reorder it or release more than 24 px beyond the strip to float it in the page. The detached panel leaves both the strip and overflow menu. Closing its floating window docks and selects the existing panel with its draft intact.

The workspace owns the `workspace` datapath. The draft binds to `^.draft`; the slider and Inbox badge share `^.unread`. Four other panels set `closable=True`. The width cap puts extra titles in the » menu. With only one docked panel the strip collapses.

# Defer structural updates with freeze

Press **Freeze**, increment the Data count and remove the last item twice. The count updates immediately. The list still shows its three original items. Press **Thaw** and the list shows the one remaining item.

The command bar calls the page’s named actions. Freeze and Thaw act on the list’s Source branch. Data bindings remain active while the renderer postpones structural changes to that branch.

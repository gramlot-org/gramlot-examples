# Synchronized charts

Read two measurements at the same second with a shared X cursor.

## Try it

Move across the upper plot to second 6. The lower plot follows at the same X position. Read 16 m/s and 89 W on their separate scales. Choose **Separate** and move again. Choose **Linked** to restore tracking.

## How it works

Both views read the same rows. The first binds its engine options to `^.options`, the second to `^.peer`. The selector changes only `.peer.syncKey`. Matching keys link the X cursors. Each chart keeps its own Y scale.

# Move nodes and branches with canvasSvg

The three groups are siblings in one SVG. Each has a stable `moveId`. The two `moveParent` values define a branch from A through B to C. Try moving A with Shift to move the entire diagram.

The line and curve use `moveFrom` and `moveTo` to follow their endpoints. When B moves, the end of the line and the start of the curve follow it. The curve's first control point travels with B too.

- Drag B and choose **Undo** to reverse the move. Choose **Redo** to apply it again. Each command appears only when available.
- Turn on **Show grid** and move B between lines. The grid alone leaves movement free.
- Enable **Snap to grid**, hide the grid and drag again. B still snaps at the selected grid step. Change the step from 10 to 20 SVG units and drag again. When moving a branch, C keeps its distance from B.
- Use **Zoom in** until the drawing exceeds the viewport. Drag the background to pan, then use **Zoom out** or pinch to change the scale.
- Choose **Restore layout** to return the nodes to their starting positions. Zoom, scroll position and grid settings stay as they were.

The canvas provides the toolbar. The SVG keeps the offsets locally. Bind `moveOffsets` to a Data path when another part of the page needs those offsets.

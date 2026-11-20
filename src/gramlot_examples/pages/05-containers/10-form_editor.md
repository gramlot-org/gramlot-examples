# Form editor

In the top toolbar, choose **Edit** and open the paint palette. In **Objects**, drag a field onto the sheet or choose it with its button. Enter its label, a unique field name and an initial value, then select **Add field**. For a dropdown, enter one choice per line. For a slider, choose the minimum, maximum and step. **Date** and **Date and time** use the browser's local date controls.

After adding a field, the palette switches to **Properties**. Select another card by its title to edit its label, value, zoom or layer. The grid button shows the guides. Set the spacing in pixels and enable **Autosnap** to snap dropped fields, moves and resizes even with the guides hidden. With Autosnap off, hold Shift for temporary snapping. Choose a local PNG, JPEG, WebP or PDF to place behind the fields on the fixed portrait sheet. For PDF backgrounds the browser must support inline PDF display; the viewer starts on page one. Choose **Use** in the toolbar to lock the positions and enter values. Choose **Edit** to continue arranging the fields.

The formTrayPane writes each card's geometry into the layout Bag. Each row uses the field name and holds its answer under the relative path `.value`. Removing a card removes its answer. Repositioning the card keeps its live field and current value. Layout, answers and background belong to this page session.

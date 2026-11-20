# Form editor

Choose a field from the palette. Enter its label, a unique field name and an initial value, then select **Add field**. For a dropdown, enter one choice per line. For a slider, choose the minimum, maximum and step. **Date** and **Date and time** use the browser's local date controls.

Move and resize the field cards. Choose a local PNG, JPEG, WebP or PDF to place behind the fields on the fixed portrait sheet. For PDF backgrounds the browser must support inline PDF display; the viewer starts on page one. Select **Try form** to lock the positions and enter values. Uncheck it to continue arranging the fields.

The tray writes each card's geometry into the layout Bag. Each row uses the field name and holds its answer under the relative path `.value`. Removing a card removes its answer. Repositioning the card keeps its live field and current value. Layout, answers and background belong to this page session.

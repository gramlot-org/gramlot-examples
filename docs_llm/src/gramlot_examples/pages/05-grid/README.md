# Grid

An order has one row per item. A grid can show the product, quantity and unit price in separate columns. In Gramlot the rows live in a Data Bag. The columns describe which fields to show and how to display them.

## Choosing a grid

Use **grid** when a table fits into a layout you already have. Use **frameGrid** when people need to work with the rows. It places the same grid in a frame where you can add a search field, row commands or an export button.

## One set of rows, two views

In **Two grids, independent views**, one grid shows furniture and the other shows items with at least two units. Change the linen chair’s quantity to zero. The chair stays in the furniture grid and disappears from the quantity-filtered grid. Both read the same record. Each grid decides which rows to show and in what order.

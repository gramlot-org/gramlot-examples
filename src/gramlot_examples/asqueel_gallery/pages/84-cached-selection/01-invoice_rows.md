<a id="ge-db-grid-cached-01"></a>
# Asqueel only · cached invoice rows

The grid reads invoice rows joined to customers, invoices and products from the
XL local Base copy. Choose up to 500,000 rows; the fixture contains 410,429.

Up to the threshold shown in the grid, the selection loads
completely. Above it, Asqueel materializes a numbered snapshot in its cache schema.
The browser normally retains only 200 rows. Scroll requests another window;
replies replace the small Bag. Headers and row numbers describe the server total.

Click a column header to sort; click again to reverse it. Shift-click another
header adds a criterion. Arrows and numbers show direction and priority. Search
requires all words to occur across the text columns; it runs on the server and
is different from typed numeric/date searchOn. Both reset the scroll to the start.

Timings show count, materialization, first window ready, server window read,
scroll-to-ready, server search, search-to-ready and server sort. Client ready
excludes paint; search total includes the 200 ms debounce. First-window latency
is not full-selection transfer time. The JSONL lesson remains available for complete resident selections.

The cache is per page and cleaned on close; Reload rebuilds the snapshot. An
abrupt server exit requires explicit cache cleanup. Unloaded row heights are
estimated. This experiment disables manual row resize/reorder and has no edits.

## Explore the same selection by group

Choose 1,000 rows and open **Grouped view** on the left. Select a state
to see its invoice lines. Close the panel to clear the branch filter.
Choose **Flat**, drag a date header from the primary Grid onto the grouped
Grid and choose year and month. Drag a numeric amount and choose **Sum**.
Move the month before the state, switch to **Hierarchical** and expand a
month. Use the grouped Grid's settings menu to save the plan in this browser.
Small selections below the cache threshold only show a summary.

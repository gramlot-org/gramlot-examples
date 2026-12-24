# Named slots for a packing list

Choose **New row** and **Box of pens**. A new row appears with quantity 12. Select it to try **Duplicate** or **Delete**. Use **Filter rows** to find Pads, then clear the filter.

Double-click the **product name** to open its Form. Use the arrows to visit another row. Clear Product and leave the field. Click the red status light to see which field needs attention. Enter a product and save. The Grid shows the change until you reload the lesson.

## Where does each command go?

| Owner | Names in the toolbar | Result |
| --- | --- | --- |
| Page | `heading,*,languageSelector` | `heading_text` supplies the text to the lesson's own `slot_heading`. The standard selector offers the configured languages. |
| Grid | `addrow,duprow,delrow,\|,*,searchOn` | The preset menu, selection commands and filter act on the packing list. Quantity also supports inline editing. |
| Linked Form | `navigation,*,semaphore,\|,formcommands,locker` | Navigate the collection, inspect validation, edit the current record or lock it. |

The Builder expands the slot names when it builds the page. A vertical bar separates groups and an asterisk takes up spare space. The Grid and Form supply the command targets.

`navigation` expands to first, previous, next and last. `formcommands` expands to delete, add, revert and save. The memory store uses `identifier="nodelabel"` so two rows can have the same product name and still open separate records.

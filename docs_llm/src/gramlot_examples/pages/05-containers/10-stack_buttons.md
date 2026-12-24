# One Stack, three controls

Type a note. Choose **Review** in the bar inside **Notes**. That bar disappears with its page. The top and bottom bars still show **Review** as selected. Choose **Home** to return to the same note.

Open **Draft** from the bottom bar. Click its cross, cancel once, then confirm. All three bars lose the Draft button. Home and the current page name stay in place because they are separate slots.

## Which widget should I use?

| What you want | What to use |
| --- | --- |
| A row of tabs attached to the panels | `tabContainer` |
| A slider or Data chooses the visible page | `stackContainer`, as in the slider lesson |
| Page buttons between fixed toolbar actions | `stackButtons` in the frame toolbar |
| Navigation inside one page | `parentStackButtons` finds the nearest enclosing Stack |
| A second control outside the frame | Pass the Stack Source node to the standalone `stackButtons` |

## Follow the selection

The top menu reads `home,|,stackButtons,*,current`. The frame supplies the central Stack. The Page supplies the Home button and current page label. The separator and flexible space belong to the menu.

Only the Stack binds `selectedPage` to `^.page`. The buttons follow the titled panels in order. **Home** writes the page name `notes` to the same Data path. Closing Draft removes its panel. Reload to restore the initial example.

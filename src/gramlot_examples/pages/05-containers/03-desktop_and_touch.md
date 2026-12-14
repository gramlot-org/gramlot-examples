# Compare desktop and touch themes

**Try this:** Compare the theme previews, open a menu and edit a field. Open dialog and floating windows to compare modality while keeping the same controls.

Choose a **Theme**, an **Appearance** and the **Spacing** in Gallery Settings.
The page uses the same controls with each choice. A phone screen, with a short side
below 600px, starts with the Tonal appearance.

With a coarse pointer, fields and command targets grow to 44px and editable text uses
the large body size. Light and dark modes are independent of the spacing. Other color
palettes change the colors and keep the spacing.

The frame contains a toolbar, a hierarchical Document menu and bound fields.
The dialog blocks interaction with the background; the floating does not.
Both share the same draft through Data bindings. “Save draft” only updates the
local status; it does not send data to a server. Export options demonstrate a
submenu and a disabled item, not actual file export.

Resize, maximize or close the windows, change the gallery theme and return:
the document title should remain. No custom DOM construction is used.

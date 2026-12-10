# Explore components with gramlotCatalog

Press the palette icon to open the catalog. Move the window by its title bar or resize it from a corner. Close it and press the palette again to reopen it.

In **Gramlot**, change **Variant** from **Default** to **primary**. The button changes and the Python snippet gains `variant="primary"`. Choose **Default** again to remove that argument.

Search for `horizontalSlider` and select it. The catalog builds a live preview for components with a self-contained sample. For other entries, use the declaration to see which parameters the component needs.

Select a widget to inspect its **CSS variables** and their values in the current theme.

In **Icons**, open **base → formatting** to compare the Regular and Fill drawings for `align-left`, or search for an icon by name. Use **Icon size (px)** in the toolbar to resize both previews. The **Options** drawer lets you adjust the glyph and its box for Normal, Hover, Selected and Checked. A site administrator can save the optional icon selection for the site and the style preset for the current theme.

## Choose the starting component

The button sets `.open` to true. The floating window binds to that value and clears it when you close the window. Its center contains the catalog with `datapath=".catalog"`. A single `dataSetter` on that Source node sets `.components.selectedPath` to `buttons.button` when the example opens.

Set `.selectedPage` to `icons` to open the icon grid or `gramlot` to return to the widget tree. Use `html` and `svg` for their element trees.

# Explore components with gramlotCatalog

Press the palette icon to open the catalog. Move the window by its title bar or resize it from a corner. Close it and press the palette again to reopen it.

In **Components**, change **Variant** from **Default** to **primary**. The button changes and the Python snippet gains `variant="primary"`. Choose **Default** again to remove that argument.

Search for `horizontalSlider` and select it. The catalog builds a live preview for components with a self-contained sample. For other entries, use the declaration to see which parameters the component needs.

In **Visual resources**, choose a palette to preview it without changing the gallery theme. Explore the styles and icons, then return to **Components**. Your component selection and search are still there.

## Choose the starting component

The button sets `.open` to true. The floating window binds to that value and clears it when you close the window. Its center contains the catalog with `datapath=".catalog"`. A single `dataSetter` on that Source node sets `.components.selectedPath` to `buttons.button` when the example opens.

The catalog keeps `.resources.selectedPath` separate. Each tab also has its own `.searchText`. The active tab is stored in `.selectedPage` as `components` or `resources`.

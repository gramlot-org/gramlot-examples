# Compare theme profiles

Enter a customer name without saving. Choose **Blueprint** in **Base theme**, then **Pillow**.
Compare field height, corner radius and toolbar spacing. Switch back to **Standard**
and check that the draft is still there.

The preview calls `gramlot.dom.mountIndexTheme("look")` at startup.
The selector reads the available themes from `look.style.names` and writes the
selection to `look.style.name`, the same bindings used by Settings.
The theme changes the presentation while the customer name stays in Data.
Save is local to this example.

To compare button treatments, open [Compare appearances](12_appearances.md).

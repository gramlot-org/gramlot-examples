# Theme CSS variables

Use the toolbar search to filter by variable path or value. Expand a matching group to see the full CSS property name and the computed value on the page root. Changing the Gallery theme or color scheme updates the values while preserving expanded groups.

**Scoped declarations** lists properties with no computed value on the page root. Its branches identify the stylesheet, enclosing CSS rules and selector. The value in that branch is the CSS declaration.

The variable catalog supplies the group paths. The companion metadata manifest supplies captions, icons and caption colors. For example, the branch with identifier `Material` appears as **Material Design**. Expand **System → System colors → Primary** to see a caption colored by the current theme.

Double-click a **Value** cell, or focus it and press **F2**. The manifest type
selects a color picker for six-digit hex colors, a slider for numeric opacity,
a list for declared choices, unit suggestions for simple measurements, and a
text field for CSS expressions. Press Enter to confirm a text edit. The preview
updates the page root or the individual scoped declaration. Reload to restore the
theme's original values.

The page uses the standard `cssVariableEditor` from **Gramlot → systools**. Omit `variables` for the whole theme, pass `variables=["--gramlot-border-width"]` for just the border width, or bind `variables="^.names"` to a list. An empty list shows no rows.

# Widget focus review

This local Python page exercises actual Gramlot controls with the proposed Base palette.
Choose Light or Dark in the header and move between controls with Tab and Shift+Tab.
The horizontal and vertical sliders have a 1 px keyboard outline, a 3 px gap and 4 px corner radius. Checkboxes and radios also have a 3 px gap. Bordered text fields retain their inner focus indicator.
The arrow keys operate composite controls. In Field states, enter an invalid email and
leave the field. Return to compare the validation border with the focus indicator.

The page stylesheet contains the palette proposal and the native HTML focus rules.
The companion patch applies the focus treatment inside Gramlot components and editors.
It is limited to the review build. Applying the patch in a separate copy of the 0.4
core and running `npm --prefix js run build` prepares both the browser assets and
the matching Python resources.

Run `python -m gramlot_examples.trials.focus.serve` with that copy's Python sources,
the 0.4 examples, the Python adapter with terminal support, and the existing read-only
Asqueel invoice demo database. The local page opens at http://127.0.0.1:8078/.
The terminal echoes typed characters. Upload samples keep file names and sizes in
the page session. Each appearance uses the same widgets and preserves their Data.

The grid toolbar's search input currently takes focus on click and is skipped by Tab.
This remains a keyboard-navigation issue independently of the focus paint.

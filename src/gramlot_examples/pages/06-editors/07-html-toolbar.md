# HTML editor toolbar

**Try this:** Select a word and click Bold in the toolbar. The button shows the state of the selection; Undo and Redo follow the history.

`htmlEditor` is a `framePane` with the editor in the center and a Gramlot
`menu(presentation="bar")` in `top`. The toolbar is not the Jodit toolbar: each
button is a `menuline` with an `htmlEditor:*` command. The command goes to the
editor of the same frame. Checked and disabled buttons follow the selection,
the history and `readonly`.

The other frame regions take more bars. The first editor adds Find and Select
all in `bottom`. The second editor uses `toolbar=False` and puts its own bar in
`top` with three commands.

Frame parameters, such as `height` and `datapath`, stay on the frame. Editor
parameters, such as `value` and `readonly`, go to the editing area. The prefix
`canvas_` sends any other attribute to the editing area, for example `canvas_id`.

**Sample data:** `07-html-toolbar_data.tytx` supplies the initial Bag in Python and JavaScript. Interface defaults initialize UI state; bindings handle later edits.

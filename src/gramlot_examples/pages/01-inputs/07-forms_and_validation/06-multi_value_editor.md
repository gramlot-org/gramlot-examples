# Edit a counter with multiValueEditor

Change **Title** to *Miles walked*, set **Count** to *5* and rename the button *Add a mile*.
Press it once. The preview and the editor both show *6*. Turn on **Disabled** to prevent another increment.

## Add a property

1. In **Button attributes**, remove **Disabled** with **×**. You can press the button again.
2. Open **Property name**, choose `disabled` from the suggestions and press **+**. The checkbox returns because the field description still declares a Boolean.
3. In **Counter values**, type `goal` as a new property name, choose **Number** and press **+**. Enter *20* in the new row. Open the Inspector to find `counter.score.goal` in Data. The preview only displays fields it reads, so adding a goal leaves the count unchanged.

## Follow an edit

The two editors use different parts of the same Data Bag.

| Editor | Where the fields live | Binding in the preview |
| --- | --- | --- |
| Button attributes | Attributes of the `.props` node | `^.props?variant` |
| Counter values | Children of the `.score` Bag | `^.score.count` |

With `rowMode="attributes"`, the button reads the caption, variant and disabled state from one node.
With `rowMode="values"`, the counter reads a text value, an integer and a color from three child nodes.
The button writes to the same `.score.count` that the second editor shows.

Each `fields` Bag describes how to edit the data. Its node labels match the property names.
The `label` attribute supplies the visible caption, `dtype` identifies the value type and
`widget` selects a specific control. The variant uses a `filteringSelect` with four choices.
The accent uses a `colorpicker`. Change it to recolor the stripe beside the count.

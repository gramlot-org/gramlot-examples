# Switch records

**Try this:** Choose Ada, edit her name, then select Alan and come back. One card follows the selected datapath; each record keeps its own values.

One card can show different records. Change its Data context and watch all its fields switch together: you learn how a variable `datapath` avoids rebuilding the card.

**Uses:** Source, Data, pointers and native binding. No endpoint calls.

<details>
<summary>More detail</summary>

**Goal:** Retarget a whole card by changing its Data context.

**Before this lesson:** [b01 · Pointers](01-pointers.md), [b04 · Native editing](../02-editing/01-native_editing.md).

## Read the page

The `filteringSelect` stores a **path string**, such as `people.alan`, in `current`. The card’s `datapath="^current"` follows that choice; all `.name`, `.field` and `.born` references resolve within the selected record.

```python
card = pane.article(datapath="^current", class_="card stack")
card.h2("^.name", id="name")
card.textbox(lbl="Edit the name of this record", value="^.name", id="name-field")
```

The records are loaded as a nested Bag from `02-variable_datapath_data.tytx`. The `filteringSelect` uses `default="people.ada"` for its initial context.

Python builds Source on the server; its JavaScript counterpart builds it on Node/Bun or in a standalone Worker. Bindings, actions and any Logic execute in the browser; Python strings containing JavaScript are not executed by Python.

## Try it and predict the result

1. Start with Ada Lovelace, Mathematics, 1815.
2. Choose Alan, edit his name to “A. M. Turing”, and leave the field.
3. Choose Grace, then Alan again: his edited name remains; Grace’s record is unchanged.

## Change it and check yourself

Add a person under `people` in the Data file with `name`, `field` and `born`. Add the matching path and caption to `values`, reload and choose them.

**Answer:** the selector writes the new path to `current` and the same card shows the new record. No separate handlers are needed for the three displays or edit field.

## The same example across stages

Compared with b01’s fixed context, one variable `datapath` retargets the same declarations together. In the later 0.2.16 c13 lesson this very technique selects a product while remote rules depend only on its category.

## Limits and next step

The selected value must be a Data path, not a record object. Reload reconstructs the initial records; local edits are not persistence. Empty/null contexts are an advanced reference case, not a new record editor.

Continue with [b03 · Setters and defaults](03-setters_and_defaults.md). The [data binding guide](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) explains the full contract.

**Sample data:** `02-variable_datapath_data.tytx` supplies the initial Bag in Python and JavaScript. Interface defaults initialize UI state; bindings handle later edits.

</details>

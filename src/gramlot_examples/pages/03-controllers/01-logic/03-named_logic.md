# Organize behavior in a Logic class

**Try this:** Change the price and compare the discounted result and change counter. The page declares the fields; two named Logic methods provide the behavior.

Open **Code → Logic** to see how the page registers the two methods on the `logic` proxy. The price formula and the change counter use the same price binding.

<details>
<summary>More detail</summary>

**Goal:** Reuse browser behavior by naming a Logic method.

**Before this lesson:** [c01 · Formula](01-formula.md), [c02 · Controller](02-controller.md).

## Read the page

The Python Page declares `func="finalPrice"`; `03-named_logic_aux.js` registers the browser methods on the `logic` proxy for all three languages. A formula method takes resolved parameters and returns a value. A controller method receives `(node, kwargs)` and writes Data with `node.SET`.

```python
pane.dataFormula(".final", func="finalPrice", price="^.price", threshold=100, _init=True)
```

`finalPrice` applies 10% off at/above the threshold. The counter keeps `this.changes` on the browser proxy and publishes the count and reason through `node.SET`.

Python builds Source on the server; its JavaScript counterpart builds it on Node/Bun or in a standalone Worker. Bindings, actions and any Logic execute in the browser; Python strings containing JavaScript are not executed by Python. Read the gallery’s **logic.js** tab (the Logic class from `03-named_logic.js`) beside the Python source.

## Try it and predict the result

1. Initial price 80 produces final 80; the change controller has not yet counted an edit.
2. Replace Price with 120: final becomes 108. The change count advances for each emitted input edit; `_reason` explains the trigger.

## Change it and check yourself

Add a second formula using `func="finalPrice"`, another result path `.other_final`, and `threshold=200`; add a paragraph bound to `.other_final`.

**Answer:** at price 120, the original formula gives 108 and the second gives 120. The same method is reused; only the declarations and threshold differ.

## Resource exercise

Create `03-named_logic.css` beside the page and add `#final { font-weight: bold; }`. Reload and inspect the stylesheet request. The final price appears in bold because the server loads the matching companion stylesheet. Remove the temporary style after the exercise.

## Limits and next step

Named Logic works without runtime inline compilation. A root `func` method does not become a named `connect_on` group: dotted event names need a resource group unavailable in the common FileServer gallery. Server-only imports cannot be placed in a module that the browser imports for Logic.

Continue with [c04 · Inline expressions](04-inline_expressions.md). The [data binding guide](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-060) explains the full contract.

**Sample data:** `03-named_logic_data.tytx` supplies the initial Bag in Python and JavaScript. Interface defaults initialize UI state; bindings handle later edits.

</details>

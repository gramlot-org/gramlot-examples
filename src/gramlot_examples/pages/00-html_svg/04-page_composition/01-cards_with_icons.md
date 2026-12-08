# Cards with icons

**Try this** — Remove the middle card with ×. Check that the first and last cards keep their titles and icons.

Three cards, each with an SVG icon. You learn how to combine text and drawings. The × buttons add a later step: removing a card from Source also removes it from the screen. Return to the buttons after **Events**.

**Uses** — Source, HTML, SVG and a browser click handler.

<details>
<summary>More detail</summary>

**Goal:** Remove a Source branch and let Gramlot remove the corresponding DOM.

**Before this lesson:** [e09 · SVG composition](../03-svg/02-svg_composition.md), [c07 · Events](../../03-controllers/03-events/01-events.md). 

## Read the page

Each × button is a direct child of its card. In the click handler, `this.parentNode` is the card’s Source node. Calling `card.parentBag.popNode(card.label)` removes that card and its SVG, wherever the group is mounted.

The labels `structure`, `drawing` and `reading` identify siblings in the same Source Bag. A `nodeId` identifies a Source node across the page. HTML `id` identifies a DOM element.

Python builds Source on the server; its JavaScript counterpart builds it on Node/Bun or in a standalone Worker. Bindings, actions and any Logic execute in the browser; Python strings containing JavaScript are not executed by Python.

## Try it and predict the result

1. Click × on Drawing. Exactly that card disappears and the two others remain.
2. Remove the others, then reload: all three return because the host builds the initial Source again.

## Change it and check yourself

Add a fourth tuple to `CARDS` and a matching branch in `icon`. Give the tuple a new Source label, then reload and remove it.

**Answer:** four cards appear and removal still targets one label. Reusing another card’s label would not give it an independent stable identity.

## The same example across stages

At the later binding stage, b08 and c08 wrap related Source operations in named Logic and combine them with Data. For values that merely change geometry/text, b07 replaces repeated Source writes with pointers; removing structure still uses Source operations.

## Limits and next step

Changes are local, not persisted or synchronized to a server. The cards are Source-only; the button declaration is a later inline-behavior layer. The installed companion Logic is empty here.

Continue with [e11 · Static report](02-static_report.md). The [authoring reference](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explains the full contract.

</details>

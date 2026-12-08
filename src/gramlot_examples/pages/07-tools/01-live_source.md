# Live Source playground

**Try this** — Add a list item, change the heading and remove the animation. Watch how the Source tree and rendered page change together.

A playground for adding, removing and changing parts of a running page, including a small SVG animation. You learn how Source changes affect the screen and how a controller with `_timing` drives an animation that stops with its section. Try this after **Events** and **Lifecycle**.

**Uses** — Live Source, menu actions and a timed controller with shared browser Logic. No Data binding.

<details>
<summary>More detail</summary>

**Goal:** Separate live Source changes from Data reactivity and let a controller own a timer.

**Before this lesson:** [e10 · Cards with icons](../00-html_svg/04-page_composition/01-cards_with_icons.md), [c07 · Events](../03-controllers/03-events/01-events.md). 

## Read the page

In Python and JavaScript, each menu action receives its target Source node directly. For example, `items` identifies the list within this instance of the lesson. `this.builder.wrapSource(items).li(...)` adds a child. The list’s Bag, `items.value`, supports `popNode` and `clear`. The other actions update the heading with `setValue`, change the circle with `setAttr` and remove the motion section from its parent Bag.

The `animate` controller and the SVG scene share a parent section. The controller finds `scene.ball` in that section’s Source Bag and updates its `cx` every 50 ms. Removing the section disposes the controller and its timer. Python and JavaScript share the same browser Logic.

Python builds Source on the server; its JavaScript counterpart builds it on Node/Bun or in a standalone Worker. Bindings, actions and any Logic execute in the browser; Python strings containing JavaScript are not executed by Python.

## Try it and predict the result

1. Begin with two list items. Add one: expect three. Remove last: expect two. Clear list: expect none.
2. Change heading: it becomes “Source is alive!”. Change ball color while it moves.
3. Remove animation: the entire motion section disappears and its controller stops with it. Reload restores the original list and animation.

## Change it and check yourself

Change `_timing` of the `animate` controller from 0.05 to 0.1 seconds.

**Answer:** updates occur about half as often; the position still depends on elapsed time, so the motion becomes less smooth, not half-speed. Removing the section still stops the timer, with no cleanup code.

## The same example across stages

In **0.2.0**, [b07 · Bound SVG](../02-binding/03-presentation/02-bound_svg.md) makes geometry follow Data (`r="^.radius"`), while c02 supplies declarative timing for a controller. This lesson already uses `_timing` for the repeated task: the provider owns the timer and its cleanup, so the page has no timer, setup or cleanup code. The animation still writes Source attributes; it is not a binding.

## Limits and next step

This advanced bridge uses a `_timing` controller and inline actions, so it is not a pure 0.1.x executable snapshot, and the inline actions need the permissive CSP profile. No Data persistence or server synchronization is present.

Continue with [b01 · Pointers](../02-binding/01-paths_and_updates/01-pointers.md). The [data binding guide](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) explains the full contract.

</details>

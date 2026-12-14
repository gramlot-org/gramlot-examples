# Switch pages in a single stack

**Try this:** Use the slider above the stack to visit a demo, edit it and return later. There is one central stack; a visited page keeps its state.

A **stackContainer** holds several panels but shows just one at a time. Unlike a tabContainer, it does not add tabs. Here a slider sits above one central stack: each demo has one iframe and one set of Data, with no separate miniature.

## Try it

Move the slider and pause on a demo. After 350 milliseconds, the central view and its title switch to that demo. While you are moving, the previous demo remains visible.

Sweep quickly past several entries. Only the choice you settle on loads; skipped demos do not start in the background.

Choose a demo with a text field. Enter something, visit another demo, then return. Your edit is still there: the stack hid the page without reloading it. The slider remains above the full-width demo on narrow screens too.

## One stack, one instance per demo

The top region of the borderContainer contains the title and slider. Its center contains the only stackContainer. Each panel declares its iframe with the URL supplied by the host. Gramlot waits until the panel first appears before assigning the URL to the browser. The carousel excludes itself to avoid recursive nesting.

Each iframe declares `src_wrapper="data"` to load the example’s initial Data without the gallery tabs. The default `lazy=True` keeps unvisited panels idle.

Visited panels remain mounted so their Data and edits survive selection changes. Only one panel is visible; visiting another demo does not create a second copy of an existing one.

## How the pause works

The slider writes `.panel`, defaulting to zero. A dataController watches that index with `_delay=350`, looks up the key and title, then updates `.active` and `.activeCaption`. The stack binds `selectedPage` to `.active`.

This is **debouncing**: wait until the user pauses, then act on their final choice. It keeps the current page visible while the slider moves and avoids loading demos the user merely passes over.

## Initial selection

Two data setters select the first demo and its title. The slider starts at zero. Each lesson owns its own Data and the iframe manages its first load.

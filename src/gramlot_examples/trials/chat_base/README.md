# Base chat: echo and interactive Source

This development example uses the core `ChatPane`, `ChatPageStore` and optional
chat collection. It needs the core chat implementation, including freshly built
runtime/prepared collections, and the Python WebSocket adapter with the processing-feedback correction. It needs
no LLM credentials.

```sh
python scripts/serve_chat_base.py --port 8773
```

Open http://127.0.0.1:8773/01-echo. Type any text for echo, or click **Source example**
(`/source`) for a reply built with Gramlot Source: an order panel with tabs Customer
(form), Items (editable grid with a `quantity * price` formula, footer total, add and
delete row) and Summary (bound values, VAT and a Confirm button that sends nothing).
Add two Source replies, edit one, and check that the other keeps its own values.
Add and delete rows and watch the total; press Confirm.
**New conversation** clears messages and their local Data; it preserves an unsent
draft. Closing the page ends this in-memory conversation.

`advanced_gallery/pages/92-chat/01-echo.py` shows Python composition and the processing hook. The outer top,
composer top and composer bottom are authored by the Page. The composer center
comes from the base component. `advanced_gallery/pages/92-chat/01-echo.js` delegates eight shared handlers
to core and implements only the Confirm and example-request actions.
The order panel is built server-side by `order_panel` in `PageStore.process_message`
with a `GramlotBuilder` that loads the standard and gallery collections; no LLM is called.

Messages can use the Page's loaded collections and named browser controllers.
Relative Data paths belong to the message; absolute paths reach shared Page Data.
Global DOM/Source IDs remain global: applications must not repeat them across
response fragments. Providers, credentials and prompt/history construction belong
to a server-side application override of `async def process_message(self, text)`.

The request shows the user message and an empty assistant message at once.
`self.reply_node` is that assistant message. The hook writes its parts with
`await self.run_sync(self.reply_node.set_value, text)`. The returned text or Source
becomes the final content.

No microphone, transcription, cancellation or persistent archive is implemented. This example is separate from the credential-backed chat trial.


Each send writes one request Bag. The server recipe reacts through the dataBinder,
updates feedback, and writes the response to the same bound conversation state.
`await self.feedback(text)` replaces the single status row above the input; it
never appends a message or moves message scroll. The example pauses before each
part to make the updates visible. The base echo implementation is immediate.

The shared bottom toolbar contains Send. This example adds its Source example
button through ui.toolbar and explicitly sizes its custom composer.top region.

The shared editor grows from 44px to 180px, with a 44px bottom toolbar. **+** adds
images, PDF and UTF-8 text/code to a draft attachment Bag, with preview/removal.
Selection uploads files in 256 KiB blocks. Send carries the completed references through the request binder. The hook can inspect
`self.request_attachments`; this provider-free example echoes text and shows
submitted attachment names/image thumbnails, without interpreting their content.
Each draft accepts up to five files.

For the shared gallery, pass this catalog.json and its pages directory to the
Python host gallery command with WebSocket enabled. The AI trial is opt-in.

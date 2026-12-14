# Echo and interactive replies

Write a message and press **Send**. Your message and an empty reply show at once.
The server then writes the echo one word at a time, as a model writes a long reply.
The feedback row above the input tells what the server does. These pauses only make
the demo easier to observe; the base echo is immediate.

Choose **Source example** twice. Each reply is an order panel with three tabs.

- **Customer**: name (required), email (validated), delivery date, shipping method and notes.
- **Items**: an editable grid. `total` is the column formula `quantity * price`. The footer shows the total. **Add row** and **Delete** (select a row first) change the rows.
- **Summary**: customer name, row count, total, VAT percentage and gross. **Confirm** marks the panel as confirmed and disables its fields. It sends nothing to the server.

Edit one panel and look at the other: it keeps its own values. Every panel has its own
relative Data path (`.order` under the message path). Sending another message preserves
both panels, their values and their DOM. **New conversation** clears the replies and
keeps an unsent draft. Closing the page ends this in-memory conversation.

The **+** button accepts images, PDF and UTF-8 text/code. This example shows
attachment names and image previews; it does not interpret files. Choose up to five files. Upload starts on selection and resumes at the last confirmed 256 KiB block while the page is open.

The composer sends a request through a Data binding. The async `process_message`
of the PageStore writes the parts of the reply in `reply_node` through `run_sync`.
It can also return plain text or a complete Gramlot Source panel as the final
content. Feedback and replies travel back through the same binding. The Source panel uses ordinary fields, formulas and
a grid, so you can edit it in place.

Open **Code** to compare how each server builds the conversation. This lesson
runs locally with no AI service or provider credentials.

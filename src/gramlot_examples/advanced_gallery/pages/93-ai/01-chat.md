# AI chat with images

Write a message and press **Send**. The PageStore sends the conversation to
the Anthropic model chosen in **Chat** and writes the answer into the bound
conversation. Ask it to draw a picture. The server uses the OpenAI model chosen in **Image** to generate a PNG.
`/image <description>` asks for an image directly.

Open the gear to change the title, instructions or background notes. They change the next request. **New conversation** clears the history and
the settings. Your model selections stay.

The **+** button attaches images, PDF and UTF-8 text/code files. Choose up to five files. The browser uploads them in 256 KiB blocks, then sends their page-owned references with the message. The provider can use their content on later turns within its context budget.

The chat pane shares its conversation with the PageStore through a Data binding.
The PageStore calls the providers and returns text or a Source containing the
generated image. The credentials stay on the server.

The server checks every choice again. A model that is not offered is rejected
before any provider call. When the server sets `GRAMLOT_AI_MODELS`, only those
models are offered. On the public gallery each page session can send a limited
number of messages and generate a limited number of images; the notice above the
input says when the limit is reached. Without API keys the lesson shows
“AI examples are not configured on this server.”

No streaming, cancellation or persistent archive is implemented. Closing the page
ends the conversation.

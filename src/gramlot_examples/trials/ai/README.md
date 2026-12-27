# AI lessons

The Advanced gallery serves one AI lesson on Python, JavaScript and Rust.
**AI chat with images** uses Anthropic for conversation and OpenAI for images.
Open Code to compare the three implementations.

The lesson declares `endpoint` and `llm`. On Python, install the provider
SDKs with `gramlot-examples[chat]`.

`environment.py` reads the server environment: `ANTHROPIC_API_KEY`,
`OPENAI_API_KEY`, `GRAMLOT_AI_MODELS`,
`GRAMLOT_AI_MAX_MESSAGES` and `GRAMLOT_AI_MAX_IMAGES`. A lesson without its keys
shows “AI examples are not configured on this server.”

```sh
export ANTHROPIC_API_KEY=… OPENAI_API_KEY=…
gramlot-gallery
```

The public Python gallery reads the variables from a root-owned env file; see
`deploy/galleries/README.md`, section “AI lessons”.

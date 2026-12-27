# Lezioni di IA

La galleria Advanced offre una lezione nativa sull’IA per Python, JavaScript e Rust.
**Chat IA con immagini** usa Anthropic per le conversazioni e OpenAI per le immagini.
Apri Code per confrontare le tre implementazioni.

La lezione dichiara `endpoint` e `llm`. Per Python, installa gli SDK
dei provider con `gramlot-examples[chat]`.

`environment.py` legge le variabili d’ambiente del server: `ANTHROPIC_API_KEY`,
`OPENAI_API_KEY`, `GRAMLOT_AI_MODELS`,
`GRAMLOT_AI_MAX_MESSAGES` e `GRAMLOT_AI_MAX_IMAGES`. Se le chiavi non sono configurate,
la lezione mostra «Gli esempi di IA non sono configurati su questo server».

```sh
export ANTHROPIC_API_KEY=… OPENAI_API_KEY=…
gramlot-gallery
```

La galleria pubblica di Python legge le variabili da un file env di proprietà
dell’utente root; vedi `deploy/galleries/README.md`, sezione «Lezioni di IA».

# Testo e link

**Prova:** segui il link locale e confronta il testo in grassetto, il testo citato e l'esempio di codice. Il valore letterale <tag> resta testo e non diventa un elemento HTML.

Paragrafi, enfasi e link nella stessa pagina. Imparerai a combinare testo ed elementi, mantenendo al sicuro il testo normale da visualizzare.

**Usa:** Source e HTML/SVG nativo. Nessun Data binding.

<details>
<summary>Maggiori dettagli</summary>

**Obiettivo:** comporre testo misto e link mantenendo il testo letterale.

**Prima di questa lezione:** [e01 · Ciao mondo](01-hello_world.md).

## Leggi la pagina

Il paragrafo contiene testo e figli `strong`, `em`, `span` e `a`. La coppia `pre().code(...)` presenta il codice come testo. Un link a un frammento usa l'attributo HTML `id`, non un'etichetta Source.

```python
main_content.h3("A local destination", id="destination")
main_content.a("Jump back to the heading", href="#destination")
```

Python crea Source sul server; il suo corrispettivo JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Trova il testo letterale `<tag>`: viene visualizzato, non trasformato in un elemento.
2. Attiva «Torna all'intestazione»: il browser si sposta su «Una destinazione locale». Il link agli standard apre a parte una pagina esterna.

## Modifica e verifica

Aggiungi `main_content.h3("More", id="more")` e `main_content.a("Read more", href="#more")`.

**Risposta:** il nuovo link porta alla nuova intestazione. Modificare solo `href` in `#missing` non crea una destinazione: i due nomi devono corrispondere.

## Limiti e passaggio successivo

Il link esterno richiede una connessione di rete. I link locali usano la navigazione nativa del browser, non un router Gramlot né una richiesta di Source remoto.

Continua con [e03 · Elenchi](03-lists.md). Il [riferimento per la creazione](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) illustra il contratto completo.

</details>

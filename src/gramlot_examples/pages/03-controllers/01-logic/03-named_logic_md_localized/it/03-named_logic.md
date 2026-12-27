# Organizza il comportamento in una classe Logic

**Prova:** Modifica il prezzo e confronta il risultato scontato e il contatore delle modifiche. La pagina dichiara i campi; due metodi Logic con un nome specifico forniscono il comportamento.

Apri **Code → Logic** per vedere come la pagina registra i due metodi sul proxy `logic`. La formula del prezzo e il contatore delle modifiche usano lo stesso binding del prezzo.

<details>
<summary>Ulteriori dettagli</summary>

**Obiettivo:** Riutilizza il comportamento del browser assegnando un nome a un metodo Logic.

**Prima di questa lezione:** [c01 · Formula](01-formula.md), [c02 · Controller](02-controller.md).

## Leggi la pagina

La pagina Python dichiara `func="finalPrice"`; `03-named_logic_aux.js` registra i metodi del browser sul proxy `logic` per tutte e tre le lingue. Un metodo formula riceve parametri risolti e restituisce un valore. Un metodo controller riceve `(node, kwargs)` e scrive in Data con `node.SET`.

```python
pane.dataFormula(".final", func="finalPrice", price="^.price", threshold=100, _init=True)
```

`finalPrice` applica uno sconto del 10% se il prezzo raggiunge o supera la soglia. Il contatore mantiene `this.changes` sul proxy del browser e pubblica il conteggio e il motivo tramite `node.SET`.

Python crea Source sul server; la controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python. Leggi la scheda **logic.js** della galleria (la classe Logic di `03-named_logic.js`) accanto al sorgente Python.

## Prova e prevedi il risultato

1. Il prezzo iniziale di 80 produce un risultato finale di 80; il controller delle modifiche non ha ancora conteggiato alcuna modifica.
2. Sostituisci Prezzo con 120: il risultato finale diventa 108. Il conteggio delle modifiche aumenta a ogni modifica dell’input emessa; `_reason` spiega cosa attiva il conteggio.

## Modifica e verifica

Aggiungi una seconda formula usando `func="finalPrice"`, un altro percorso per il risultato `.other_final` e `threshold=200`; aggiungi un paragrafo associato a `.other_final`.

**Risposta:** con un prezzo di 120, la formula originale restituisce 108 e la seconda restituisce 120. Si riutilizza lo stesso metodo; cambiano solo le dichiarazioni e la soglia.

## Esercizio sulle risorse

Crea `03-named_logic.css` accanto alla pagina e aggiungi `#final { font-weight: bold; }`. Ricarica e controlla la richiesta del foglio di stile. Il prezzo finale appare in grassetto perché il server carica il foglio di stile complementare corrispondente. Rimuovi lo stile temporaneo al termine dell’esercizio.

## Limiti e passaggio successivo

Logic con nomi specifici funziona senza compilazione inline in fase di esecuzione. Un metodo radice `func` non diventa un gruppo `connect_on` con nome specifico: i nomi di evento con punti richiedono un gruppo di risorse non disponibile nella galleria comune FileServer. Gli import solo server non possono essere inseriti in un modulo importato dal browser per Logic.

Continua con [c04 · Espressioni inline](04-inline_expressions.md). La [guida ai binding dei dati](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-060) spiega il contratto completo.

**Dati di esempio:** `03-named_logic_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>

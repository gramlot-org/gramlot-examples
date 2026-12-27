# Componi una scena SVG

**Prova così:** trova le case, gli alberi e i fiori ripetuti. Ogni piccolo metodo riceve una posizione; i cicli riutilizzano questi metodi per creare un’unica scena.

Una scena SVG composta da parti più piccole. Imparerai come i gruppi e i metodi riutilizzabili per costruire la pagina rendono più facile seguire un disegno articolato.

**Usa:** Source e HTML/SVG nativo. Nessun data binding.

<details>
<summary>Più dettagli</summary>

**Obiettivo:** riutilizzare i metodi che costruiscono Source per comporre una scena.

**Prima di questa lezione:** [e03 · Elenchi](../01-html_basics/03-lists.md), [e08 · Forme SVG](01-svg_shapes.md).

## Leggi la pagina

`house`, `tree` e `flower` riempiono un gruppo nello stesso SVG. Una trasformazione sposta l’intero gruppo, così le coordinate dei suoi figli restano locali.

```python
for x in (115, 330):
    self.house(drawing, x)
# Inside house:
group = drawing.g(transform=f"translate({x} 0)")
```

Python costruisce Source sul server; il suo equivalente JavaScript lo costruisce su Node/Bun o in un Worker autonomo. I binding, le azioni e l’eventuale Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Provalo e prevedi il risultato

1. Conta due case, tre alberi e tre fiori.
2. Confronta le due case: le dichiarazioni dei loro figli sono condivise; cambia solo la traslazione del gruppo.

## Modificalo e mettiti alla prova

Modifica le posizioni delle case in `(115, 330, 210)` e ricarica.

**Risposta:** vengono costruite tre case. Quella aggiunta potrebbe sovrapporsi agli elementi dello scenario già presenti: un ciclo riutilizza le dichiarazioni, ma non risolve automaticamente la disposizione. Prova ad allargare il viewBox o a riposizionare gli elementi con criterio.

## Limiti e passo successivo

Si tratta di normali metodi helper di Page che costruiscono Source, non di un registro di ricette né di un’API per componenti. La scena è statica.

Continua con [e10 · Schede con icone](../04-page_composition/01-cards_with_icons.md). La [guida di riferimento per la creazione](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) spiega il contratto completo.

</details>

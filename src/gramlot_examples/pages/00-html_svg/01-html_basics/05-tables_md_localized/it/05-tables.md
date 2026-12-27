# Tabelle con intestazioni e totali

**Prova:** controlla il totale di una riga e i totali finali. Nella tua copia, aggiungi una regione a ROWS: il ciclo e i calcoli la includono automaticamente.

Una tabella con intestazioni, righe e un totale. Imparerai a trasformare un piccolo insieme di dati in una tabella leggibile senza ripetere le dichiarazioni delle righe.

**Usa:** Source e HTML/SVG nativo. Nessun Data binding.

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** ricavare righe e totali da un unico insieme di dati fisso.

**Prima di questa lezione:** [e03 · Elenchi](03-lists.md).

## Leggi la pagina

`ROWS` contiene North (12, 8), South (9, 11) e West (15, 6). `thead`, `tbody` e `tfoot` definiscono la struttura della tabella; `scope` identifica le intestazioni di righe e colonne. Python calcola `q1 + q2` prima di scrivere ogni cella.

```python
for value in (q1, q2, q1 + q2):
    row.td(str(value))
```

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. Binding, azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Controlla i totali delle righe: 20, 20 e 21.
2. Controlla il piè di pagina: Q1 = 36, Q2 = 25, totale = 61. Spiega perché entrambi i totali usano le stesse tuple.

## Modifica e verifica

Aggiungi `("East", 2, 3)` a `ROWS` e ricarica la pagina.

**Risposta:** la nuova riga totalizza 5; il piè di pagina diventa 38, 28 e 66. Non serve modificare i calcoli specifici delle celle, perché il ciclo e le somme leggono l’insieme di dati ampliato.

## Lo stesso esempio nelle fasi successive

Nella successiva lezione c01 della versione 0.2.0, la stessa idea di un totale calcolato diventa `dataFormula`: gli input modificano Data e il framework pianifica un nuovo calcolo. Il vecchio calcolo statico resta valido per un report fisso.

## Limiti e passaggio successivo

I totali sono fissati nel Source creato. Modificare una costante richiede una ricostruzione o un ricaricamento; non crea formule dinamiche.

Continua con [e06 · Moduli](../02-native_controls/01-forms.md). La [guida di riferimento per la creazione](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) illustra il contratto completo.

</details>

# Pagina semantica

**Prova:** usa Story e Notes per spostarti tra le sezioni. Confronta header, navigation, main, article e footer con la struttura nel sorgente.

Una pagina con un’intestazione, una navigazione, il contenuto principale e un piè di pagina. Scopri come HTML assegna un ruolo a ogni parte e come i link portano alle sezioni della pagina.

**Usa:** Source e HTML/SVG nativo. Nessun data binding.

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** crea aree semantiche e collega la navigazione ai relativi ID.

**Prima di questa lezione:** [e02 · Testo e link](02-text_and_links.md), [e03 · Elenchi](03-lists.md).

## Leggi la pagina

Il Source dichiara `header`, `nav`, un landmark main, un `article`, un `aside` e `footer`. `aria_label` assegna un nome alla navigazione. I link Story e Notes puntano a `id="story"` e `id="notes"`.

```python
nav.a("Story", href="#story")
article = main_content.article(id="story", class_="stack")
```

Qui `main_content` è una variabile elemento, distinta dal metodo Page `main(root)`.

Python genera il Source sul server; la sua controparte JavaScript lo genera su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Attiva Notes, poi Story. Ogni link punta alla propria sezione nell’anteprima.
2. Esamina il Source: le schede visive e i landmark semantici sono dichiarazioni, non un template HTML separato.

## Modifica e verifica

Aggiungi `main_content.article(id="references").h2("References")` e un link di navigazione con `href="#references"`.

**Risposta:** compare una terza destinazione; il browser gestisce lo spostamento. Aggiungere solo un link non creerebbe un article.

## Limiti e prossimo passo

Il markup dei landmark, da solo, non dimostra che un’intera applicazione sia accessibile. Questa lezione non include un router lato client né un database.

Continua con [e05 · Tabelle](05-tables.md). La [guida di riferimento per la creazione](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) spiega l’intero contratto.

</details>

# Crea una pagina completa per un evento

**Prova:** usa la navigazione della pagina, esamina il programma e apri una domanda. Questa pagina statica completa combina le piccole tecniche HTML e SVG delle lezioni precedenti.

Una pagina completa per un evento che combina gli elementi HTML e SVG di questa sezione. Imparerai a organizzare una pagina più ampia in piccoli metodi di costruzione. Più avanti, **Pagina completa con binding** farà sì che la stessa pagina segua i dati condivisi.

**Usa:** Source e HTML/SVG nativi. Nessun binding di Data.

<details>
<summary>Più dettagli</summary>

**Obiettivo:** assemblare una pagina statica completa a partire da sezioni Source già comprese.

**Prima di questa lezione:** [e04 · Pagina semantica](../01-html_basics/04-semantic_page.md), [e07 · Disclosure nativo](../02-native_controls/02-native_disclosure.md), [e09 · Composizione SVG](../03-svg/02-svg_composition.md), [e11 · Report statico](02-static_report.md).

## Leggi la pagina

`main` chiama gli helper per intestazione, hero, punti salienti, programma, relatori, mappa e FAQ. Il programma e le schede dei relatori leggono tuple locali. I link di ancoraggio nativi collegano la navigazione agli ID delle sezioni; la mappa è un’illustrazione SVG.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python contenenti JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Segui il link Programma e conta tre sessioni; la sezione Relatori mostra Mira e Theo.
2. Apri la FAQ sulla mappa: dice che la mappa non è interattiva. Non c’è alcuna azione di prenotazione.

## Modifica e verifica

Aggiungi una quarta tupla di sessione, poi cambia la didascalia della tabella da “Tre brevi sessioni” a “Quattro brevi sessioni”.

**Risposta:** dopo il ricaricamento compaiono quattro righe; la didascalia richiede una modifica a parte perché è un valore letterale. Aggiungere un relatore a una sessione non aggiunge automaticamente una scheda relatore: `SPEAKERS` è un dataset separato.

## Lo stesso esempio nelle diverse fasi

Mantieni questa pagina come fase precedente. In **0.2.0**, [b11 · Pagina completa con binding](../../02-binding/04-complete_page.md) riprende la pagina dell’evento: un titolo Data alimenta più testi, un flag del relatore controlla sia la riga sia la scheda e un flag FAQ controlla tutte le risposte. Questi puntatori condivisi eliminano il codice di aggiornamento separato per ogni destinazione; i nuovi controlli rendono la pagina successiva più ricca, non universalmente più breve.

## Limiti e passo successivo

“Completa” indica un esempio composto delle funzionalità disponibili in questa fase, non un’applicazione per le prenotazioni né una trattazione di tutte le API di Gramlot.

Continua con [e13 · Playground Source interattivo](../../07-tools/01-live_source.md). Il [riferimento per la scrittura](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) spiega il contratto completo.

</details>

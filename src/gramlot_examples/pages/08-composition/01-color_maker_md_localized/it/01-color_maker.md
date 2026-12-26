# Creatore di colori riutilizzabile

**Prova:** apri la palette, seleziona Sfondo, Testo o Ombra e sposta un cursore. Le modifiche casuali interessano solo il blocco selezionato; i tre editor usano lo stesso metodo con percorsi dati diversi.

Questo è un esempio didattico di blocchi Source riutilizzabili.

Apri la palette mobile con l’icona della palette accanto al titolo. Seleziona un blocco
facendo clic al suo interno o attivando uno dei suoi cursori; lo sfondo viene evidenziato.
La finestra mobile non è modale e può essere spostata. Chiudila e riaprila per mantenere i colori.

Sposta **Rosso**, **Verde** o **Blu** in uno dei pannelli. Il campione, il valore RGB
numerico e una parte del poster si aggiornano immediatamente. Gli altri due pannelli mantengono i propri valori.
La palette ha un solo pulsante **Casuale**. Assegna tre numeri interi casuali da 0 a
255 solo al blocco selezionato. Inizialmente è selezionato Sfondo, usando un valore
predefinito di Data. La selezione appartiene alla palette; l’helper RGB riutilizzabile
non sa quale blocco è selezionato e usa soltanto il proprio percorso dati relativo.

Prova anche a usare i cursori con la tastiera: attiva un cursore e usa i tasti freccia.

## Cosa notare

I nove cursori sono creati da due cicli, non da nove dichiarazioni copiate.
`palette()` chiama `color_rgb()` su tre sezioni con percorsi dati relativi diversi:
`.background`, `.ink` e `.shadow`, all’interno del contesto `maker` della pagina.
I percorsi `^.red`, `^.green`, `^.blue` e `.rgb` del metodo restano invariati.

`color_rgb()` definisce una formula locale; le sue tre istanze calcolano in modo indipendente.
`preview()` si collega ai loro risultati. Una breve azione del pulsante usa il contesto selezionato per assegnare valori casuali ai canali.
Non ci sono aggiornamenti manuali del DOM, RPC o Logic personalizzata nel browser. I colori iniziali sono valori predefiniti dell’interfaccia sui cursori.
Ricaricando la pagina vengono ripristinati; questo esempio non salva una palette.

## Leggi il codice in quest’ordine

1. **main**: apre la palette e compone l’esempio.
2. **palette**: crea tre contesti, tiene traccia della selezione e assegna valori casuali al blocco selezionato.
3. **color_rgb / colorRgb**: scorre i canali e calcola il valore RGB locale.
4. **preview**: usa i tre risultati negli stili di sfondo, testo e ombra.

Il foglio di stile associato gestisce layout, tipografia e presentazione adattiva;
non contiene comportamenti dell’applicazione. I controlli si trovano in una palette mobile separata, così l’anteprima principale rimane visibile.
I temi chiari e scuri della galleria definiscono lo stile dei controlli circostanti; i colori scelti
per il poster sono a tua discrezione e possono creare intenzionalmente scarso contrasto.

## Riutilizzalo in un progetto

Consulta la [guida alla composizione](README.md) per `from mywidgets import color_rgb`.
Estrai il metodo in una funzione che accetta un nodo Source padre, senza `self`.
Un padre diverso `datapath` ricolloca tutti i suoi binding locali. Passando lo stesso
contesto a due istanze, invece, entrambe modificano gli stessi dati Data.

La stessa regola vale per blocchi più grandi: un modulo per l’indirizzo di un cliente, un pannello dei filtri o
una scheda riepilogativa possono essere funzioni prima di dover diventare un nuovo componente.

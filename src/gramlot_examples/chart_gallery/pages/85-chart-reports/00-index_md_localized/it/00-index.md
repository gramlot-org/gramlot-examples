# Grafici · Report live

> **Cosa imparerai** — Usa i report server esistenti con il configuratore di grafici condiviso. Sia la configurazione sia le righe visualizzate risiedono in Data: le modifiche raggiungono i grafici tramite normali binding.

## Per iniziare

- **Vendite australiane:** totali annuali dal database, una griglia e due grafici che osservano la relativa vista filtrata. Confronta il fatturato, i clienti distinti, il fatturato per cliente e la variazione annuale.
- **Vendite nel tempo:** istantanee giornaliere o mensili preparate dal server, con assi di riproduzione stabili. La navigazione temporale seleziona le istantanee; il renderer non aggrega i record aziendali.
- **Stati e sobborghi:** fai clic su uno stato, esamina i confini dei sobborghi ABS, poi torna all’Australia. Anno, misura e ricerca nella griglia restano selezionati.
- **Righe Attribute / righe Value:** lo stesso contratto del report con entrambe le rappresentazioni delle righe Bag, inclusi risultati vuoti e richieste non riuscite.

## Motori e reattività

ECharts offre viste 2D, 3D e geografiche; Plotly offre viste 2D, 3D numeriche e geografiche; Vega supporta i grafici a barre, a linee e a torta implementati; uPlot gestisce segnali numerici e temporali a linee. I motori vengono caricati quando servono. Il configuratore propone le combinazioni supportate. Il 3D richiede WebGL.

Un grafico legge il Bag delle righe e il Bag della sua configurazione. Se modifichi uno dei due, la vista si aggiorna. Filtrare la griglia modifica la vista condivisa senza eliminare le righe sorgente. I grafici indipendenti mantengono configurazioni separate sullo stesso archivio.

## Prerequisiti lato server

Le pagine delle vendite usano il provider PostgreSQL/Asqueel esistente, in sola lettura, le geometrie degli stati australiani e i file delle località ABS SAL 2021. Si tratta dei report originali del database, non di fixture sostitutive. Le due fixture di righe indicate esplicitamente sono esempi deterministici di qualificazione. Non è inclusa alcuna applicazione per le fatture.

La sezione comune **Grafici** introduce i componenti con lezioni più brevi. Questi report live ampliano la sezione con i casi originali end-to-end. Stacca Esempio, Spiegazione e Codice per esaminarli affiancati.

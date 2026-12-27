# Monitor di sistema

Il monitor di sistema appartiene alla famiglia **Real-time** della galleria Advanced:
`advanced_gallery/pages/10-realtime`. È una lezione di sviluppo. Richiede checkout di sviluppo collegati di
Gramlot, gramlot-examples e gramlot-py-server, con la raccolta di grafici.
Dal checkout del server Python:

```sh
python -m pip install -e '.[system-monitor]'
python -m gramlot_py_server.gallery.base.system_monitor --gallery --port 8905
```

Nella galleria, apri **System monitor**. Le schede
mostrano la dashboard funzionante, una spiegazione guidata e il relativo sorgente
Python. **Streaming sine waves** e **Microphone analysis** si trovano nella galleria Base
(`pages/10-realtime`): richiedono solo il browser. Questo host opzionale si collega solo a localhost.
Leggi [la lezione](system_analysis.md), poi `Page.main()` per la composizione.
Lo stesso modulo di pagina include `PageStore`, che gestisce il confine tra controlli e metriche, e `PsutilHandler`, che restituisce un Bag che il controller applica a Data. Una lista circolare fissa
visita un handler per tick e legge solo quando è in esecuzione e un pannello correlato è aperto.

Per la dashboard autonoma:

```sh
python -m gramlot_py_server.gallery.base.system_monitor --port 8904
```

- `/`: pannelli spostabili con barre per core, grafici ad anello per RAM/Swap, griglia dei processi,
  cronologia, attività/capacità del disco e interfacce. **Add panel → Process memory**
  mostra barre RSS orizzontali (10, 20, 50 o tutti i processi). La griglia dei processi rimane
  completa; le griglie offrono ricerca condivisa e filtri per colonna.
La pagina usa una barra degli strumenti standard con menu e icone SVG Play/Stop. L'esempio gestisce un piccolo intervallo asyncio; un impulso di Data attiva un normale
controller PageStore. Non viene aggiunta alcuna API per i timer al core o al server.
Ogni pagina gestisce la propria cronologia e i propri valori di riferimento della CPU. I primi valori di velocità sconosciuti restano assenti.
Le somme di rete includono il loopback. L'enumerazione delle connessioni è stata intenzionalmente rimossa.

La RAM è calcolata sottraendo la memoria disponibile dal totale. L'RSS dei processi può contare più volte le pagine condivise.
I volumi sono mostrati separatamente, senza sommarli. Il tempo di raccolta esclude il trasporto e il rendering.
Questa è una dashboard didattica, non un agente di monitoraggio per la produzione.

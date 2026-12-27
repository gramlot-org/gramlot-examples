# Analisi del microfono

> **Cosa imparerai**
>
> Collega una sorgente dati live del browser a grafici condivisi: l’analizzatore
> audio scrive la forma d’onda e lo spettro come array numerici in Data, e i grafici osservano quei valori.

## Prova

Premi **Play** e concedi l’accesso al microfono. Parla o fai un suono: la forma d’onda
mostra l’ampiezza nel tempo, mentre lo spettro mostra l’energia in funzione della frequenza.
Premi **Stop** per rilasciare il microfono. È necessario HTTPS o localhost.

## Segui il codice

`main()` dichiara i controlli e i pannelli dei grafici. `audioAnalyser` gestisce
l’acquisizione dal microfono e pubblica i risultati tramite binding. I grafici leggono gli stessi percorsi
Data; l’esempio non disegna i campioni con codice DOM dell’applicazione.

La dimensione FFT controlla la finestra di analisi e la risoluzione in frequenza. La frequenza di aggiornamento
controlla ogni quanto i campioni raggiungono i grafici. La scala in dB è relativa al
segnale digitale, non alla pressione sonora calibrata. L’elaborazione del microfono da parte del browser
può influire sulle misurazioni.

## Privacy e ciclo di vita

L’acquisizione inizia solo dopo aver premuto Play. L’audio resta nel browser: questo esempio non
lo registra né lo carica. Stop rilascia l’acquisizione. Le autorizzazioni del microfono e i dispositivi
disponibili dipendono dal browser e dal sistema operativo.

## Leggi accanto all’esempio live

Trascina l’etichetta della scheda Example, Explanation o Code fuori dalla barra per disporre i pannelli mobili
uno accanto all’altro. Chiudi una finestra mobile per riportare il relativo pannello nella scheda.

## Un nodo per ogni snapshot

Ogni output è un singolo nodo Data contenente un array. Con una dimensione FFT di 1024, la forma d’onda
contiene 1024 numeri e lo spettro ne contiene 512: non sono 1536 nodi Bag.
Ogni frame sostituisce gli array, attivando i binding esistenti. I grafici mantengono
le proprie istanze di componente e renderer. Un array vuoto significa che non ci sono ancora campioni.

`signal_chart()` riutilizza la stessa dichiarazione per entrambi i grafici. `rowMode="samples"`
seleziona l’input dell’array condiviso. X è l’indice del campione moltiplicato per `sampleStep`:
1000 / sample rate dà i millisecondi; sample rate / FFT size dà gli hertz.
Le formule vengono eseguite prima del rendering (`_init=True`), fornendo un passo di 1 finché
l’acquisizione non fornisce una frequenza di campionamento. Il file Data condiviso imposta lo stato iniziale di arresto, il limite inferiore dello spettro e le opzioni delle serie per tutti e tre i server. Finché l’analizzatore non pubblica il primo frame,
i grafici mostrano «No data to display». I valori dello spettro al di sotto del limite inferiore configurato, compreso il silenzio, diventano
−100 dB. Le opzioni delle serie restano un piccolo Bag di configurazione, separato dai campioni.
L’esempio usa direttamente `chartView`: il configuratore ChartPane basato sulle righe
non è adatto a questi snapshot del segnale.

## Assi stabili

L’ampiezza della forma d’onda resta tra -1 e +1; lo spettro resta tra minimumDb
e 0 dB. Gli snapshot silenziosi e quelli intensi restano quindi visivamente confrontabili.
`sampleMin` e `sampleMax` impostano questi intervalli nel componente del grafico condiviso.
L’estensione orizzontale cambia solo con la dimensione FFT o la frequenza di campionamento, mai con
l’ampiezza del segnale.


## Il contesto rende riutilizzabile il blocco

Il contenitore principale ha `datapath="audio"`. I suoi controlli e l’analizzatore usano
binding relativi, come `^.running` e `^.waveform.samples`. Ogni grafico riceve un
contenitore con il proprio datapath relativo: `.waveform` o `.spectrum`. All’interno di
`signal_chart`, i nomi non cambiano mai: `.samples`, `^.step` e `^.options`.
Spostando il contenitore si sposta il contesto Data; l’helper non costruisce percorsi
e non conosce il nome della propria istanza. Gli array di campioni si trovano quindi in
`audio.waveform.samples` e `audio.spectrum.samples`.

I due selettori numerici usano lo stesso schema: `.fftSize` e `.frameRate` sono
contesti di istanza; `number_choice` legge `.choice` e calcola `.value`.

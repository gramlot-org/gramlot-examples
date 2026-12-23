# Synthesizer

> **Cosa imparerai**
>
> Costruisci uno strumento a partire dai Data: la tastiera scrive le note tenute, le manopole scrivono i
> parametri del suono e un modulo Logic trasforma questi valori in Web Audio. Cassetti, un albero e
> due grafici completano l’ambiente di lavoro.

## Provalo

Fai clic su un tasto. La posizione verticale imposta l’intensità: la parte superiore del tasto produce un suono
più morbido, mentre il bordo inferiore lo rende più forte. Tieni premuto il pulsante e spostati in su e in giù
per modificare l’intensità della nota che sta suonando.
Trascina lungo i tasti per eseguire un glissando.

Fai clic una volta sul sintetizzatore per assegnargli il focus della tastiera. Poi suona con i tasti del computer:
`A S D F G H J K L ;` sono i tasti bianchi a partire da C4 e `W E T Y U O P` sono i tasti neri.
Puoi suonare più tasti contemporaneamente. Tieni premuto Shift per mantenere le note: rilasciando Shift, le note si interrompono.
Z e X trasportano l’intera tastiera di un’ottava verso il basso o verso l’alto.

Nell’esempio Python o JavaScript, tieni premuto **A** mentre trascini il **Joystick**.
Spostalo a sinistra o a destra per ottenere il tremolo (volume pulsante), in su o in giù per aggiungere il vibrato
(tono pulsante), oppure in diagonale per combinarli. **Rate Hz** controlla entrambi gli effetti.
Rilascia il joystick tenendo premuta la nota per sentire di nuovo il suono originale.

Scegli un suono nel cassetto **Sounds** a sinistra. Apri **Sound** a destra per combinare tre
oscillatori, poi salva il risultato: lo troverai in My sounds. Apri **Scope** in basso per vedere la forma d’onda,
le armoniche e la figura di Lissajous dell’uscita.

## I Data guidano il suono

Il contenitore principale ha `datapath="keyboard"`. Tutti i percorsi seguenti sono relativi a esso.

- `.held` contiene un nodo per ogni nota tenuta, per esempio `n60` per il tasto C4 sullo schermo. Il suo valore
  è l’intensità, da 1 a 127. Il mouse, i tasti del computer e Shift scrivono in questo ramo.
- `.synth` contiene il suono: inviluppo, filtro, vibrato, volume, bilanciamento e i tre livelli in `.synth.layers`.
  Le manopole e i campi degli oscillatori sono associati a questi valori.
- `.stick` contiene la posizione corrente del joystick, al di fuori del suono salvato. Il componente nativo
  `slider2d(point="^.stick", variant="joystick")` scrive entrambe le coordinate in un unico Bag.
  La curva quadratica consente un controllo preciso vicino al centro. Una corsa a metà produce
  un tremolo del 25% sull’asse X o 25 cent aggiuntivi sull’asse Y. Entrambe le direzioni hanno la stessa profondità.
  Al rilascio, `returnSpeed=200` e `returnEasing="ease-out"` riportano entrambi gli assi a zero.
- `.transpose` è la manopola Octave, da −2 a +2.

I tasti si illuminano tramite il loro attributo `class`: `^.held.n60:={} ? 'key white on' : 'key white'`.
Nessun handler modifica le classi del DOM.

## Un’unica Logic per tre pagine

Le pagine Python e JavaScript includono il joystick. La pagina Rust usa solo le manopole.
Tutte e tre usano la logica del browser in `03-synthesizer_aux.js`.

Gli handler dei tasti e del mouse consistono in una sola riga e chiamano un metodo Logic, per esempio
`connect_onpointerdown="gramlot.logic.keyboardPress(this, event)"`. `this` è il nodo Source, quindi il
metodo scrive nei Data usando percorsi relativi. `keyboardPress`, `keyboardGlide` e `keyboardRelease` gestiscono
il mouse; `computerKey` gestisce i tasti del computer, Shift e l’ottava.

I controller indicano gli altri metodi con `func`:

- `syncVoices` viene eseguito quando cambia `.held`. Avvia una voce per ogni nuova nota e rilascia le
  voci corrispondenti alle note rimosse dal ramo. Se cambia l’intensità di una nota già in esecuzione, il suo gain si modifica in
  circa 15 ms.
- `updateSynth` viene eseguito quando si sposta una manopola del suono o il joystick. Modifica i nodi audio
  condivisi, anche mentre le note stanno suonando.
- `listPresets`, `selectSound` e `savePreset` gestiscono la libreria dei suoni.

`=` legge un valore senza renderlo un trigger. `syncVoices` viene quindi eseguito solo quando cambiano le note
e legge il suono corrente quando si avvia una voce.

## Il grafo audio

Ogni voce combina i livelli attivi in un unico inviluppo. Tutte le voci passano poi attraverso un filtro passa-basso,
il volume, un bilanciamento stereo, un compressore e un analizzatore. Un oscillatore a bassa frequenza controlla
sia il detune di ogni voce sia il gain del volume. Al massimo, il tremolo fa oscillare il gain
dal silenzio al volume selezionato. Al massimo, il vibrato aggiunge 100 cent all’impostazione della manopola tramite il joystick. Il compressore evita che un accordo superi il livello di clipping.

I browser avviano l’audio solo all’interno di un gesto dell’utente. I metodi degli handler chiamano prima `unlockAudio()`:
crea il contesto audio e lo riattiva se è sospeso.

## Libreria dei suoni

Il cassetto **Sounds** è un `tree` su `.library`. `buildLibrary` scrive un ramo per ogni categoria predefinita
e un ramo My sounds per i suoni salvati in questo browser. Il percorso selezionato arriva in
`.librarySelection`. `selectSound` scrive ogni valore di quel suono sotto `.synth` e i widget
seguono i propri binding. I suoni salvati rimangono nella memoria del browser per questo sito.

## Oscilloscopi

Il cassetto Scope segue l’ultima nota suonata. `watchScope` legge i dati dell’analizzatore al massimo ogni 50 ms
mentre una nota suona e scrive due array.

- **Waveform** mostra gli ultimi tre periodi della nota. La finestra inizia nel punto in cui il segnale
  attraversa lo zero salendo, così la forma rimane ferma. Un oscillatore sinusoidale mostra una sinusoide; Saw mostra un
  dente di sega; due oscillatori detuned mostrano il battimento.
- **Harmonics** mostra le armoniche da 1 a 16 della nota, relative alla più intensa. Una sinusoide ha una sola
  barra. Un dente di sega ha tutte le armoniche, con livello 1/n. Un’onda quadra ha solo le armoniche dispari.
  Abbassa Cutoff per vedere il filtro attenuare le barre più alte.
- **Lissajous** disegna l’uscita sull’asse X e la stessa uscita, con un ritardo di un quarto di periodo, sull’asse Y. Una sinusoide
  disegna un cerchio; ogni altra forma d’onda disegna la propria figura. Due oscillatori detuned fanno ruotare lentamente la
  figura, mentre il vibrato la fa pulsare. L’SVG `polyline` associa `points` a
  `.scope.lissajous.points`: Logic scrive i punti e nessun handler disegna nel DOM.

I tre oscilloscopi usano come scala il picco più alto della nota corrente. Si riducono durante il rilascio
e tornano a 0 quando non c’è suono.

La forma d’onda usa il grafico a linee uPlot dell’esempio del microfono. uPlot disegna solo linee, quindi per le
armoniche viene usato il grafico a barre ECharts. Il file Data condiviso imposta le opzioni delle serie e il passo iniziale
della forma d’onda per tutti e tre i server.

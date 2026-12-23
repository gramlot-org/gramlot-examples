# Laboratorio interattivo dei segnali

Due onde possono annullarsi a vicenda? Imposta entrambe le sorgenti su Sine, a 3 Hz e con ampiezza 0.80. Imposta A a 0° e B a 180°, con entrambi i controlli del rumore a zero. Scegli **Sum**. I grafici delle singole onde continuano a oscillare, ma il picco del segnale combinato si arrotonda a 0.000. Riporta B a 0° e il picco raggiunge 1.600.

## Prova

- Seleziona fino a quattro generatori. Quando cambi il numero, le impostazioni dei generatori inattivi vengono conservate. **Subtract from A** calcola A − B − C − D con quattro ingressi. Anche **Multiply** e **Average** operano campione per campione.
- Confronta un’onda sinusoidale a 16 Hz con 64 e 512 campioni al secondo. Ogni finestra copre un secondo. La frequenza di campionamento cambia il numero di punti, indipendentemente dalla velocità dell’animazione. Gli spigoli netti vengono campionati direttamente e possono causare aliasing.
- Sposta il puntatore lungo una traccia. Tutti i grafici seguono la stessa coordinata temporale. Le scale degli ingressi sono fisse a ±1.5. L’uscita viene ridimensionata per adattarsi al risultato.
- **Animate** fa avanzare la finestra di un centesimo di secondo ogni 100 ms. Metti in pausa per confrontare le tracce. Il rumore è deterministico e si ripete con la finestra.
- Scegli uno slot e premi **Save**. Modifica una forma d’onda o ricarica la pagina, poi scegli **Restore**. I tre slot vengono salvati in questo browser per l’origine corrente. Il ripristino mette in pausa l’animazione e ricostruisce i campioni a partire dai parametri e dalla posizione salvati.

## Come funziona

Lo stesso generatore viene montato in `lab.a` e `lab.d`. Ognuno usa percorsi relativi per i parametri, il riepilogo, i campioni e lo stile. Una formula osserva il Bag dei parametri locali. Il gruppo del campionatore, dell’orologio e del cursore è intenzionalmente condiviso tramite `lab.mix.rate`, `lab.offset`, `lab.step` e `lab.cursor`.

Il mixer osserva i quattro array di campioni, il numero di ingressi attivi e l’operazione. Il risultato alimenta sia il grafico sia il picco assoluto. Prova **Telecomando del segnale** per modificare gli stessi ingressi da una seconda pagina.

# Controllo remoto del segnale

Modifica qui **la frequenza A** e osserva la frequenza e il grafico nel laboratorio qui sotto. Seleziona **Moltiplica** e confronta il picco riportato con il segnale misto. La console si avvia a 5 Hz, con fase zero per B e sottrazione, così la prima connessione è visibile.

## Come funziona

La console e il laboratorio incorporato sono due pagine Gramlot. Ognuna ha i propri dati. L’iframe copia quattro percorsi espliciti dalla console quando si connette e ogni volta che cambiano.

- `lab.a.params.frequency` imposta la prima frequenza.
- `lab.b.params.phase` imposta la seconda fase.
- `lab.mix.operation` seleziona il calcolo.
- `lab.running` avvia o mette in pausa l’animazione.

Questi input viaggiano in una sola direzione. Una modifica locale nel laboratorio resta locale finché la console non invia un’altra modifica a quel percorso. Il canale di ritorno è un `dataSubscriber` separato che copia `lab.result.peak` dall’iframe in `lab.readback` in questa pagina. La console riceve il picco senza ricevere alcun array di campioni.

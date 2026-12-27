# Tempo reale

Queste pagine mostrano dati che cambiano molte volte al secondo e i grafici
che li seguono tramite binding ordinari.

- **Onde sinusoidali in streaming:** un timer del browser sostituisce il campione
  più vecchio di 600 in un Bag; il grafico condiviso si ridisegna a partire dai Data.
- **Analisi del microfono:** il browser acquisisce campioni dal microfono su richiesta
  e aggiorna i grafici della forma d’onda e dello spettro. L’audio resta nel browser.
- **Sintetizzatore:** i tasti tenuti premuti e le manopole scrivono nei Data; un modulo
  Logic riproduce le note con Web Audio e mostra l’uscita negli stessi grafici.
  Sposta il joystick a sinistra o a destra per il tremolo e in alto o in basso per il vibrato.
- **Monitor di sistema** (gallerie Python con l’extra `system-monitor`): il
  server legge i dati di CPU, memoria, processi, disco e rete con psutil e
  li invia ai pannelli mobili della dashboard.

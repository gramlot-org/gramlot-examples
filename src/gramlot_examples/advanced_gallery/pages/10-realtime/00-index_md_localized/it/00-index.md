# Tempo reale

Queste pagine mostrano Data che cambia molte volte al secondo e i grafici
che lo seguono tramite binding ordinari.

- **Laboratorio interattivo di segnali** combina fino a quattro onde e ne traccia il risultato.
- **Telecomando del segnale** invia le impostazioni al laboratorio in un iframe e ne legge il picco.
- **Onde sinusoidali in streaming:** un timer del browser sostituisce il campione più vecchio dei 600 presenti
  in un Bag; il grafico condiviso si ridisegna a partire da Data.
- **Analisi del microfono:** il browser acquisisce campioni dal microfono su richiesta
  e aggiorna i grafici della forma d’onda e dello spettro. L’audio resta nel browser.
- **Monitor di sistema** (gallerie Python con l’extra `system-monitor`): il
  server legge i dati di CPU, memoria, processi, disco e rete con psutil e
  li invia ai pannelli mobili del dashboard.

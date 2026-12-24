# Bande di confidenza

Mostra l’intervallo intorno a una serie di stime usando due limiti forniti.

## Prova

Al passaggio 2 l’intervallo va da 14 a 16. Al passaggio 7 va da 18 a 32. Scegli **Solo contorno** per vedere come le linee superiore e inferiore definiscono l’area ombreggiata. La stima resta invariata.

## Come funziona

L’esempio include una stima precalcolata e due limiti di confidenza illustrativi per ogni passaggio. Il grafico non esegue alcun calcolo statistico. Il `range` Bag sotto `.options.bands` assegna un nome alle serie superiore e inferiore sullo stesso asse. Il selettore cambia il colore di riempimento tra le due serie.

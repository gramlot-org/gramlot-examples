# Stati e sobborghi

> **Cosa imparerai** — Fai clic su uno stato australiano per esplorarne i sobborghi senza perdere l’anno, la misura o la ricerca.

Fai clic su uno stato sulla mappa per caricare i confini dei sobborghi e le righe di vendita dell’ABS. Seleziona Australia per tornare alla vista iniziale. Cambia anno o misura e cerca nella griglia: queste scelte restano invariate durante l’esplorazione.

`selectedTerritory` richiama l’RPC esistente. Il provider associa le località dei clienti ai confini dell’ABS SAL 2021. Le località non associate restano visibili nella tabella e nei totali; non vengono assegnate a un altro sobborgo. Le aree grigie non hanno vendite associate. I contatori mostrano i confini, le aree con vendite associate e le località non associate.

La geometria restituita aggiorna il Bag di configurazione. Sia la griglia sia il grafico continuano a osservare le righe dei risultati. Le impostazioni del grafico includono mappe 2D e barre 3D di ECharts su una mappa, con una linea di base configurabile. I confini sono approssimazioni statistiche, non confini legali.

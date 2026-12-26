# Coordinate parallele

Confronta le auto su cinque assi numerici.

## Prova

Modifica un valore nella griglia. La linea dell’auto corrispondente si piega in corrispondenza dell’asse di quella colonna. Trascina lungo un asse nel grafico per selezionare le linee che attraversano quell’intervallo.

Svuota una cella: la linea non avrà un punto su quell’asse, mai uno zero.

## Leggi le dichiarazioni

- Ogni riga è una polilinea. `captionField='car'` è il suo nome nel tooltip.
- Ogni misura in `measures` corrisponde a un asse verticale, il cui nome è la didascalia in `seriesOptions`.
- `seriesOptions` può contenere `min` e `max` per una misura; altrimenti l’asse segue i dati.
- Il grafico e la griglia leggono lo stesso `.rows` Bag.
- Solo il motore ECharts disegna le coordinate parallele.

## Cosa insegna

Assi con unità diverse possono stare fianco a fianco perché ognuno ha la propria scala. Il grafico mostra come si confrontano le righe, non quanto è grande un totale.

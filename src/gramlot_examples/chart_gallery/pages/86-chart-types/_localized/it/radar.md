# Radar

Confronta i prodotti in base a cinque criteri.

## Prova

Modifica un punteggio nella griglia. Il poligono del prodotto si sposta sull’asse di quel criterio.

Ogni asse termina al punteggio più alto della relativa colonna. **Velocità** è diversa: il suo massimo è fissato a 10 nelle opzioni della serie, quindi abbassare tutti i punteggi di velocità non ne modifica la scala.

Svuota una cella: il prodotto perde il suo poligono. Un poligono richiede un valore su ogni asse; un vertice vuoto si troverebbe al centro, come uno zero.

## Leggi le dichiarazioni

- Ogni riga corrisponde a un poligono. `captionField='product'` lo nomina nella legenda e nel tooltip.
- Ogni misura corrisponde a un asse. `measures` elenca i criteri; la didascalia in `seriesOptions` è il nome dell’asse.
- `seriesOptions` può contenere `min` e `max` per una misura. In loro assenza, l’asse segue i dati.
- La griglia e il grafico leggono lo stesso `.rows` Bag, quindi una modifica aggiorna entrambi.
- Solo il motore ECharts disegna un radar.

## Cosa insegna

Le colonne delle misure determinano la forma del grafico. Aggiungendo una colonna numerica a `measures` si aggiunge un asse.

# Mappa di calore

Mostra l'attività per giorno della settimana e ora.

## Prova

Modifica un numero in **Events**. La cella corrispondente a quel giorno e a quell'ora cambia colore, e la scala cromatica si adatta ai nuovi valori minimo e massimo dei dati.

Svuota una cella: il quadrato resta vuoto, non viene mai colorato come se contenesse zero.

## Leggi le dichiarazioni

- `captionField='day'` è la categoria X e `secondCaptionField='hour'` è la categoria Y. Entrambe provengono dalle righe.
- L'unica misura, `events`, determina il colore della cella. La scala va dal valore più piccolo a quello più grande presente.
- Il colore della scala deriva da `color` della misura in `seriesOptions`.
- Due righe con lo stesso giorno e la stessa ora sono un errore mostrato nell'area del grafico. Prepara una riga per ogni coppia.
- Solo il motore ECharts disegna una mappa di calore.

## Cosa insegna

La griglia elenca una riga per cella; il grafico le dispone in due dimensioni. Non viene calcolata alcuna tabella pivot.

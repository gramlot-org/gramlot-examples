# Scelta singola: un codice o flag individuali

Un ordine richiede un solo metodo di consegna. Scegli **Express**. La sua etichetta è leggibile per il cliente, mentre il campo memorizza il codice `express`. Usa questo gruppo quando il resto dell'applicazione ha bisogno di un solo valore per un record, un filtro o un comando.

Ora scegli **Busta** nel gruppo di imballaggio. Confronta i due flag: quello della busta diventa true e quello della scatola diventa false. Il codice di consegna rimane invariato. I singoli pulsanti di opzione sono adatti a un modello che ha già campi booleani separati e richiede l'esclusione reciproca all'interno di un gruppo.

Per un nuovo record con una sola colonna per la consegna, usa direttamente il gruppo che restituisce un codice. Creare dei flag e scrivere un controller per convertirli di nuovo in un unico codice significherebbe duplicare il lavoro del widget.

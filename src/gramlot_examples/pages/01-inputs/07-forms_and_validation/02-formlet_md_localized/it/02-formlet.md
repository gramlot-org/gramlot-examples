# Disponi i campi con formlet

**Prova:** passa da una a due colonne. Gli stessi campi si spostano senza perdere i valori; la nota mantiene la propria impostazione della posizione dell’etichetta.

Disponi i campi in colonne e condividi le impostazioni delle etichette. Cambiando il layout, ogni campo e la relativa bozza vengono preservati.

**Usa:** gli input e le raccolte di layout della versione 0.3, labelbox e i binding Source/Data. Non servono database, servizi di salvataggio dei moduli o endpoint.

<details>
<summary>Più dettagli</summary>

`formlet` dimensiona automaticamente le etichette a sinistra in base a quella più larga in ogni colonna visualizzata, senza larghezze fisse. Fornisce una griglia e impostazioni predefinite condivise per `lbl_*` / `box_*`. La dichiarazione di un campo ha la precedenza. Le impostazioni predefinite che contengono puntatori vengono risolte nell’ambito Data del formlet. Gli aggiornamenti del layout mantengono gli stessi controlli, il focus e il testo non ancora confermato. `columns` accetta un intero o una lista di tracce CSS; `col_min_width` seleziona una griglia adattiva, come mostrato da GroupBox. Usa le impostazioni della galleria per provare altre posizioni delle etichette.

**Dati di esempio:** `02-formlet_data.tytx` fornisce il Bag iniziale in Python e JavaScript. Le impostazioni predefinite dell’interfaccia inizializzano lo stato dell’interfaccia utente; i binding gestiscono le modifiche successive.

</details>

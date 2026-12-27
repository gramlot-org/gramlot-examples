# Pulsanti a discesa e menu di comandi

**Prova così:** apri Export e scegli CSV. Ripeti tenendo premuto Shift: il comando diventa anche l’azione principale. L’elemento non disponibile non può essere eseguito.

La superficie principale esegue l’azione; la freccia apre il menu. Seleziona un comando tenendo premuto Shift per eseguirlo e impostarlo come predefinito.

**Usa:** i componenti di comando integrati, Source, Data e il motore di azioni condiviso. Nessun endpoint o database.

<details>
<summary>Altri dettagli</summary>

`dropDownButton` è un unico comando diviso: la superficie principale non apre mai il menu. La freccia lo apre; i tasti freccia, Home/End ed Escape consentono di spostarsi nel menu o di chiuderlo. La selezione normale esegue soltanto il comando; la selezione con Shift lo esegue e modifica l’azione o la didascalia predefinita. `persist=True` richiede un ID stabile e salva il codice dell’elemento per questo URL di pagina nella memoria del browser. Non viene salvato nulla che possa essere eseguito. Su touch, la selezione normale esegue il comando; al momento, per impostare un valore predefinito è necessario usare Shift. È un menu locale e piatto, senza menu annidati o barre di pulsanti.

**Dati di esempio:** `03-dropdown_button_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia utente; i binding gestiscono le modifiche successive.

</details>

# Visualizza un valore booleano come interruttore

**Prova:** fai clic sull’interruttore oppure mettilo a fuoco e premi Spazio. La casella di controllo standard usa lo stesso valore booleano; confronta il comportamento in sola lettura e disabilitato.

Un interruttore e una casella di controllo condividono un valore booleano. Confrontane l’aspetto, le etichette e lo stato di sola lettura.

**Usa:** le raccolte di input e layout 0.3, labelbox e i binding Source/Data. Nessun database, servizio di salvataggio dei moduli o endpoint.

<details>
<summary>Altri dettagli</summary>

`checkbox(mode="switch")` mantiene il valore booleano esistente, labelbox, la convalida e la modifica tramite la casella di controllo nativa. Il suo input interno espone `role="switch"`; premendo Spazio lo si attiva o disattiva. `readonly` e `disabled` impediscono le modifiche. La modalità predefinita resta `checkbox`. Il primo interruttore usa `switch_color="^switch_color"`, inizialmente viola. Modifica quel valore Data per cambiare il colore della traccia quando è attivo; impostalo su null per ripristinare il colore del tema. Lo stato inattivo e gli altri interruttori mantengono i colori del tema. In caso contrario, i colori seguono il tema e la modalità touch amplia l’area cliccabile dell’etichetta.

</details>

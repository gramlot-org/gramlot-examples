# Slider verticale

**Prova:** sposta lo slider verticale dal basso verso l’alto. Lo slider orizzontale e la visualizzazione numerica seguono lo stesso valore da 0 a 100.

Gli slider verticali e orizzontali condividono lo stesso livello. Il valore minimo dello slider verticale è in basso e quello massimo in alto.

**Usa:** la raccolta di input 0.3, la labelbox condivisa, Source, Data e i binding. Nessuna chiamata agli endpoint, store o motore di convalida.

<details>
<summary>Ulteriori dettagli</summary>

`verticalSlider` condivide il contratto numerico e di modifica di `horizontalSlider`. La modalità di scrittura CSS standard orienta verticalmente il range nativo; il valore aumenta verso l’alto. Prova ArrowUp e ArrowDown, poi sposta l’etichetta. Home/End seguono il comportamento nativo della modalità di scrittura del browser: WebKit e Chromium possono selezionare estremi opposti. Il componente orizzontale mostra che l’orientamento non modifica il valore di Data.

Tutti i controlli usano `lbl`, `lbl_position` (TL per impostazione predefinita; un puntatore lo fa seguire a Data) e i prefissi di stile condivisi `lbl_`/`box_`. Disabilita i controlli per confrontarne il comportamento comune. Le varianti di layout delle etichette si trovano in Settings (⚙) nel piè di pagina della galleria.

</details>

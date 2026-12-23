# Scegliere e associare un colore

**Prova:** scegli un colore e confronta entrambi i selettori con il campione. Tutti e tre leggono lo stesso valore di colore.

Scegli un colore in uno dei due selettori. Entrambi i controlli e il campione seguono lo stesso valore Data.

**Usa:** la raccolta di input 0.3, labelbox condiviso, Source, Data e binding. Nessuna chiamata agli endpoint, nessuno store e nessun motore di convalida.

<details>
<summary>Altri dettagli</summary>

`colorpicker` usa la finestra di dialogo nativa del browser per la scelta del colore e una stringa `#rrggbb`. In modalità Live usa gli eventi di input forniti dal browser; altrimenti, il valore viene applicato al cambio. Il campione usa un normale binding di stile Source. L’aspetto della finestra di dialogo può variare da un browser all’altro.

Tutti i controlli usano `lbl`, `lbl_position` (TL per impostazione predefinita; un puntatore fa sì che segua Data) e i prefissi di stile condivisi `lbl_`/`box_`. Disattiva i controlli per confrontarne il comportamento comune. Le varianti di layout delle etichette si trovano in Settings (⚙), nel piè di pagina della galleria.

</details>

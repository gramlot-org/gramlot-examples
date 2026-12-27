# Etichette e riquadri

> **Cosa imparerai**
>
> Assegnare un'etichetta a qualsiasi elemento HTML e definire lo stile del suo
> riquadro esterno, usando lo stesso meccanismo Labelbox dei componenti Gramlot.

`input` e `div` sono normali elementi HTML. Aggiungere `lbl` chiede a Gramlot di
mostrare l'elemento all'interno di un Labelbox con quell'etichetta. `div` mantiene
il paragrafo come elemento figlio: un Labelbox può racchiudere contenuti, non solo un input.

`box_width`, `box_padding`, `box_border` e `box_border_radius` definiscono lo stile del Labelbox esterno.
Entrambi i riquadri hanno la stessa larghezza; `box_max_width="100%"` consente al Summary
di adattarsi a pannelli più piccoli. Il bordo usa il colore del tema corrente. Sono
distinti da `color` o `padding` applicati all'elemento stesso. Prova a modificare la
larghezza o il padding, oppure aggiungi `lbl_position="L"` per posizionare un'etichetta a sinistra.

Questo è lo stesso Labelbox usato dai componenti Gramlot, che verranno presentati nel
prossimo capitolo. `html_button` seleziona esplicitamente il pulsante HTML nativo; `button`
seleziona il componente più ricco di Gramlot. Il pulsante nativo in questo esempio non esegue alcuna azione.

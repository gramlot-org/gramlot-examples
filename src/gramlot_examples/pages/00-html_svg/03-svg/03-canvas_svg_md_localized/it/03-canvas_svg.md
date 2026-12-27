# Spostare nodi e rami con canvasSvg

I tre gruppi sono elementi fratelli nello stesso SVG. Ognuno ha un `moveId` stabile. I due valori `moveParent` definiscono un ramo da A, passando per B, fino a C. Prova a spostare A tenendo premuto Shift per spostare l’intero diagramma.

La linea e la curva usano `moveFrom` e `moveTo` per seguire i rispettivi estremi. Quando sposti B, l’estremità della linea e l’inizio della curva lo seguono. Anche il primo punto di controllo della curva si sposta insieme a B.

- Trascina B e scegli **Annulla** per invertire lo spostamento. Scegli **Ripeti** per applicarlo di nuovo. Ogni comando appare solo quando è disponibile.
- Attiva **Mostra griglia** e sposta B tra le linee. La griglia, da sola, non limita il movimento.
- Attiva **Allinea alla griglia**, nascondi la griglia e trascina di nuovo. B continua ad allinearsi alla spaziatura selezionata. Modifica la spaziatura da 10 a 20 unità SVG e trascina di nuovo. Quando sposti un ramo, C mantiene la stessa distanza da B.
- Usa **Ingrandisci** finché il disegno non supera l’area visibile. Trascina lo sfondo per spostare la vista, poi usa **Riduci** o il gesto di pizzicamento per cambiare la scala.
- Scegli **Ripristina layout** per riportare i nodi alle posizioni iniziali. Lo zoom, la posizione di scorrimento e le impostazioni della griglia restano invariate.

La barra degli strumenti è fornita dall’area di disegno. L’SVG mantiene localmente gli scostamenti. Associa `moveOffsets` a un Data path se un’altra parte della pagina deve accedere a questi scostamenti.

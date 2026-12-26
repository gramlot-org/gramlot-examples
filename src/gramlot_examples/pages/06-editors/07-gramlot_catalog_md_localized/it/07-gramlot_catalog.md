# Esplora i componenti con gramlotCatalog

Premi l’icona della tavolozza per aprire il catalogo. Sposta la finestra dalla barra del titolo oppure ridimensionala da un angolo. Chiudila e premi di nuovo la tavolozza per riaprirla.

In **Gramlot**, cambia **Variant** da **Default** a **primary**. Il pulsante cambia e lo snippet Python aggiunge `variant="primary"`. Scegli di nuovo **Default** per rimuovere l’argomento.

Cerca `horizontalSlider` e selezionalo. Il catalogo genera un’anteprima dal vivo per i componenti con un esempio autonomo. Per le altre voci, consulta la dichiarazione per vedere quali parametri richiede il componente.

Seleziona un widget per esaminarne le **variabili CSS** e i relativi valori nel tema attuale.

In **Icons**, apri **base → formatting** per confrontare i disegni Regular e Fill di `align-left`, oppure cerca un’icona per nome. Usa **Icon size (px)** nella barra degli strumenti per ridimensionare entrambe le anteprime. Il riquadro **Options** ti consente di regolare il glifo e il relativo riquadro per Normal, Hover, Selected e Checked. Un amministratore del sito può salvare la selezione facoltativa dell’icona per il sito e la preimpostazione di stile per il tema attuale.

## Scegli il componente iniziale

Il pulsante imposta `.open` su true. La finestra mobile si associa a quel valore e lo azzera quando la chiudi. Al centro si trova il catalogo con `datapath=".catalog"`. Un singolo `dataSetter` su quel nodo Source imposta `.components.selectedPath` su `buttons.button` all’apertura dell’esempio.

Imposta `.selectedPage` su `icons` per aprire la griglia delle icone oppure su `gramlot` per tornare all’albero dei widget. Usa `html` e `svg` per visualizzare i rispettivi alberi degli elementi.

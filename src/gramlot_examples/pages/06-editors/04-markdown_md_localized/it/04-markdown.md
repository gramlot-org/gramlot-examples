# Editor Markdown

**Prova:** modifica un titolo e confronta Codice, Anteprima e Testo formattato. Le viste condividono lo stesso Markdown; usa Codice per i blocchi complessi.

`codeMirror`, `markdownPreview` e `markdownEditor` si collegano a un’unica stringa Markdown.
ProseMirror consente di modificare i blocchi supportati e offre Grassetto, Corsivo, Codice, Annulla e Ripeti.
Tabelle, HTML incorporato, testo barrato e blocchi di elenchi di attività mantengono la sorgente come
blocchi opachi; usa Codice per modificarli. I documenti con frontmatter o definizioni
di riferimenti vengono preservati come un unico blocco. La sintassi supportata viene normalizzata dopo la modifica
in formato avanzato. Annullando fino allo stato iniziale si ripristina esattamente la sorgente originale.

L’anteprima esegue il rendering del Markdown con markdown-it, con HTML disabilitato, all’interno di un iframe
sandbox. Non esegue gli script della pagina. Nell’IDE, Salva/Ripristina e il salvataggio da tastiera operano
sullo stesso documento, e la cronologia segue la vista attiva.

Abilita **Consenti HTML incorporato** per eseguire il rendering dell’HTML incorporato nell’anteprima Markdown. È disabilitato per impostazione predefinita. Quando è abilitato, l’output viene ripulito per rimuovere gli script e i gestori di eventi e continua a essere visualizzato in un iframe sandbox. Il testo formattato conserva l’HTML originale come blocchi sorgente; modifica il relativo markup in Codice. Attivare o disattivare questa opzione non modifica il documento né azzera la cronologia degli annullamenti.

**Dati di esempio:** `04-markdown_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia utente; i binding gestiscono le modifiche successive.

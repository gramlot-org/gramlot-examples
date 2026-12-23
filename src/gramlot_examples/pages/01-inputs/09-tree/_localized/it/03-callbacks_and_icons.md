# Icone degli alberi ed etichette calcolate

**Prova:** espandi Documents in entrambi gli alberi e attiva/disattiva l’etichetta con formattazione avanzata. Entrambi leggono lo stesso Bag; i callback con nome scelgono etichette e icone diverse.

Confronta il testo calcolato, le etichette HTML strutturate e le icone scelte dai metodi Logic con nome.

## Prova

I callback sono metodi Logic sincroni con nome, chiamati come `method(sourceNode, {item, path, opened, selected})`. `getLabel` sostituisce il calcolo dell’etichetta; in caso contrario, `labelAttribute` precede `labelCb`. I callback dell’etichetta restituiscono esattamente `{text: string}` oppure `{html: string}`. L’HTML viene sanificato con DOMPurify: gli script, i gestori di eventi e i controlli di moduli incorporati vengono rimossi. Gli attributi delle etichette semplici e i valori scalari vengono sempre trattati come testo. `getLabelClass` sostituisce il calcolo predefinito delle classi; le classi selezionate vengono comunque aggiunte. `getIconClass` restituisce classi CSS; una stringa vuota nasconde l’icona. Non sono supportati né la valutazione di stringhe come callback né i marcatori HTML speciali. Attiva/disattiva Documents con contenuto avanzato per vedere un attributo Bag aggiornare entrambi gli alberi. Questi esempi non implementano badge, azioni sulle righe o trascinamento.

**Dati di esempio:** `03-callbacks_and_icons_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia utente; i binding gestiscono le modifiche successive.

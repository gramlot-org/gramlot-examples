# Comandi delle finestre

`dialog` e `floatingPane` provengono dalla raccolta dei layout. `html_dialog` indica sempre
HTML nativo e resta disponibile per gli usi di basso livello del framework.

```python
window = root.dialog(title="Editor", open="^editor.open",
                     movable=True, resizable=True, collapsible=True,
                     maximizable=True, maximized="^editor.maximized",
                     beforeClose="beforeClose", width="440px", height="360px")
frame = window.frame
frame.top.menu(presentation="bar").menuline("documenti:save")
frame.center.contentPane(frameTarget=True, selfsubscribe_save="save")
frame.bottom.menu(presentation="bar").menuline(caption="Close", action="closeWindow")
```

Il frame è un elemento figlio di Source, con gli stessi cinque helper di regione di
un framePane autonomo. I controlli del titolo della finestra fanno parte della
cornice esterna. Lo stato di apertura/compressione e la geometria possono essere
associati a Data; al termine di un trascinamento o ridimensionamento, la geometria
viene scritta una sola volta. Le associazioni semplici `^` scrivono i valori anche
nella sorgente; le associazioni letterali e in sola lettura mantengono le regole
standard dei componenti.

Dialog blocca l'interazione, anche quando è compresso. Floating non è modale. Per
impostazione predefinita, in Dialog spostamento, ridimensionamento e compressione
sono disattivati; in Floating sono attivati. Entrambi si aprono chiusi e possono
essere chiusi. La compressione mantiene il frame e ripristina le dimensioni da
espanso. La chiusura mantiene montati i contenuti e le bozze; l'eliminazione di
Source distrugge la finestra.

`beforeClose` è un metodo Logic con nome, chiamato con Source della finestra e `{reason}`.
Restituisce bool o Promise<bool>; false annulla la chiusura. Questo controllo viene
applicato alla X, a Escape e a `requestClose(reason)` di Source. Impostare esplicitamente a false lo
stato di apertura associato ignora il controllo. L'eliminazione di Source avvia lo
smontaggio. Risultati non validi o errori mantengono aperta la finestra e generano
una diagnostica. Le richieste di chiusura duplicate in attesa vengono accorpate e il
completamento tardivo dopo la chiusura o lo smontaggio viene ignorato. Escape e X
rispettano closable.

Prova a spostare e ridimensionare con la tastiera usando il titolo o la maniglia e
le frecce; prova anche il ripristino del focus, l'instradamento di Save a ciascun
frame, l'annullamento della chiusura, l'uso di più finestre e la modifica dello
sfondo. Una finestra modale nativa è locale al proprio documento; non blocca un
iframe che la contiene. L'ingrandimento è facoltativo in entrambi i componenti
(`maximizable=True`); `maximized` è false per impostazione predefinita e supporta l'associazione
bidirezionale. □ riempie il viewport del documento, ❐ ripristina la geometria
normale (limitata se il viewport si è ridotto). L'ingrandimento sospende lo
spostamento e il ridimensionamento senza modificarne le impostazioni definite.
La compressione è indipendente: una finestra ingrandita e compressa, quando viene
espansa, torna alle dimensioni del viewport. Dialog rimane nella stessa sessione
modale durante queste transizioni; Floating resta non modale. Chiudere e riaprire
mantiene lo stato e i contenuti. Le associazioni della geometria continuano a
descrivere il rettangolo normale, non il viewport ingrandito. Disattivando
maximizable, si ripristinano le dimensioni normali. La persistenza della geometria
tra ricaricamenti e una maturità stabile restano fuori da questa sperimentazione.

## Leggi la composizione

Entrambe le finestre chiamano `contents` per creare il proprio frame. Aprile entrambe e
prova i controlli sullo sfondo: la differenza voluta è la modalità. Poi spostale,
ridimensionali, comprimile e ingrandiscile; chiudendole e riaprendole, i dati Data
della pagina devono restare invariati.

## Etichette dei campi

`lbl` dichiara l'etichetta visibile e la associa all'input tramite il labelbox
condiviso. Non servono un elemento HTML label separato né un nome ARIA ripetuto.

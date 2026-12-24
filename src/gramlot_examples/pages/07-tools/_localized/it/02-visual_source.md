# Editor visuale

## Prova

Apri **Esempi → Strumenti → Editor visuale**. È uno strumento a pagina intera.

1. Apri **Catalogo**, seleziona **Gramlot**, cerca `tabContainer` e trascinalo su `pageRoot` in Source.
   La barra degli strumenti cerca in una sola radice alla volta. Seleziona **HTML** o **SVG** per riutilizzare la
   query in quella radice. Per disegnare un cerchio, trascina `svg` su `pageRoot` e `circle` su quel nodo SVG.
2. Trascina `formlet` sul nuovo contenitore. Inserisci il titolo richiesto per la scheda e scegli **Inserisci**.
3. Seleziona il formlet. In **Proprietà → Contenitore**, modifica il titolo o pageName.
   Le altre schede delle proprietà riguardano stili, comportamento e convalida. Le modifiche aggiornano Source.
4. Aggiungi un campo di testo. Fai clic su di esso nell'anteprima per selezionarlo e digita normalmente;
   i pulsanti di comando e i link vengono selezionati senza eseguire le relative azioni.
5. Scollega una regione della barra laterale usando la relativa icona; chiudi la finestra mobile per agganciarla di nuovo.
   Source, Data, binding e istanze di input restano invariati.
6. Scarica o copia Source, scegli **Nuovo**, quindi apri il file `.grmlt` salvato.
   I file non validi lasciano intatto il progetto corrente.

L'albero Source esamina pageRoot; l'albero Data esamina il Data effettivo della pagina,
escludendo lo stato riservato `__editor`. Entrambi dispongono della ricerca nativa dell'albero.
Un `data_root` / `dataRoot` non vuoto limita l'ambito dell'editor a un Data Bag specifico.

## Leggi il codice

Python e JavaScript compongono ciascuno `VisualEditor` in un unico metodo principale ed espongono
`SourceImport` tramite il contratto di upload condiviso. L'ambiente fornisce le
raccolte. Il comportamento riutilizzabile è `VisualEditorLogic`, non duplicato nel codice della pagina.
I metadati dei widget e dei contenitori padre forniscono i moduli delle proprietà. Prima della creazione vengono richiesti solo i parametri di inserimento obbligatori; quelli facoltativi restano modificabili in seguito.

Scarica e Copia Source contengono lo stesso documento `.grmlt`: il blocco Source
pageRoot, seguito dal blocco Data della pagina se Data non è vuoto. Escludono lo stato dell'interfaccia utente,
le raccolte, Logic con nome e `__editor`. **Nuovo** cancella il documento modificato e i relativi dati, mantenendo i controlli dell'editor. **Apri** accetta un file `.grmlt` fino a 5 MiB e
sostituisce Source e i dati della pagina. Apri solo Source attendibili, perché il loro comportamento può essere eseguito.

## Codice e chat facoltativi

Un host può configurare un documento Python o JavaScript e aggiungere il pannello Code.
Le modifiche restano una bozza fino al salvataggio esplicito. I controlli di revisione e sintassi proteggono
dalla sovrascrittura di un file modificato. L'anteprima esegue il Page.main salvato; non installa gli endpoint di destinazione né la Logic associata. La galleria standard non ha alcun file configurato
e non abilita Remote Edit.

Il launcher opzionale della chat Python compone lo stesso editor con ChatPane. La configurazione del provider
viene fornita separatamente; la chat modifica la bozza, senza mai salvarla implicitamente.

## Limiti

Spostare un ramo Source ricostruisce il controllo spostato; scollegare un pannello sposta solo
il relativo DOM. La radice non può essere spostata; i cicli e le destinazioni incompatibili vengono rifiutati.
I nodi basati su resolver non possono essere spostati. L'annullamento/ripristino e il riordino dei fratelli non sono
implementati. Gli editor di proprietà scalari/enum non supportano tutti i tipi di oggetto/callback.
I valori non supportati vengono mantenuti, non convertiti silenziosamente. Gli attributi HTML senza
metadati espongono stili comuni e contenuto testuale; non si tratta di un IDE HTML completo.

Il ridimensionamento automatico della regione inferiore in WebKit rimane un difetto noto del layout. Anche gli upload dei Worker avviati da file mantengono la documentata limitazione di WebKit nella lettura dei file. L'esportazione di file in Chromium e WebKit su HTTP usano l'uploader condiviso senza fallback.

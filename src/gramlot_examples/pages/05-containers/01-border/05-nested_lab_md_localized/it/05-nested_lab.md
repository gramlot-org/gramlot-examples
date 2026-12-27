# Area di lavoro con regioni annidate

**Prova:** sposta un controllo delle dimensioni, poi trascina il separatore corrispondente. Entrambi aggiornano la stessa dimensione; i livelli annidati mantengono le proprie dimensioni.

Questa è una piccola area di lavoro cliente con diversi layout al suo interno. È volutamente più articolata dei primi esempi: navigazione, dettagli, un editor e l’output hanno tutti bisogno di spazio. Gli slider ti aiutano a vedere quale contenitore gestisce ciascuna area.

Se a prima vista la pagina ti sembra complicata, inizia con un solo slider. Non devi capire subito l’intera disposizione.

## Prova

Sposta leggermente uno slider delle dimensioni di una regione, poi riportalo indietro. Segui il bordo che si sposta. Appartiene all’area di lavoro esterna o a un layout al suo interno? Ripeti con uno slider di un altro livello.

Poi trascina lo stesso separatore. Lo slider si sposta subito: entrambi i controlli aggiornano lo stesso numero. Apri l’Inspector su Data per seguire `regions.outer.left` mentre sposti lo slider della larghezza di Navigation o il relativo separatore. Prova anche con una regione annidata.

Ora inserisci il nome di un cliente e una nota. Modifica anche una data o un’opzione di consegna. Cerca i punti in cui questi valori si ripetono. Sono visualizzazioni degli stessi Data condivisi, non copie separate dei dati del cliente.

Sposta di nuovo gli slider. Le regioni diventano più larghe, più strette, più alte o più basse, mentre le tue modifiche rimangono. Chiudi un pannello a scomparsa, riordina un’altra area e riaprilo. Nascondere un pannello non ne elimina il contenuto.

Infine, prova i controlli del design e del raggio degli angoli. Modificano l’aspetto, ma la stessa area di lavoro cliente rimane attiva.

## Come un numero diventa una dimensione

Lo slider e la regione usano entrambi un semplice puntatore allo stesso numero. Le larghezze e le altezze numeriche delle regioni sono espresse in pixel; borderContainer le converte internamente in CSS. Trascinando il separatore, il numero vincolato viene riscritto tramite il binding, così lo slider si aggiorna subito.

```python
sliders.horizontalSlider(value="^regions.outer.left", min=90, max=240, step=1, live=True)
nav = outer.borderContainer(region="left", width="^regions.outer.left",
                            splitter=True, minSize=90, maxSize=240)
```

Ogni slider delle dimensioni usa `step=1`. Inoltre, corregge i numeri ricevuti tramite il binding:
una misura frazionaria del separatore, come `176.73`, diventa `177` in Data; poi il
pannello e l’etichetta seguono lo stesso valore. Nell’Inspector, imposta `regions.outer.left`
su `176.73` e osserva come si assesta su `177`. Lo slider scrive solo quando è necessaria
una correzione; un numero già allineato alla griglia degli incrementi non viene riscritto.

Non c’è alcun suffisso di formattazione né controller di sincronizzazione. `regions` è semplicemente il ramo di Data scelto da questo esempio; non è un parametro speciale del contenitore. Puoi trovare tutti e sette i binding delle dimensioni condivisi in **Code**.

I contenitori annidati hanno comunque una responsabilità semplice: ognuno dispone i propri figli immediati. Il contenitore esterno non calcola la posizione di ogni campo all’interno dell’editor.

## Cosa riutilizzare nella tua pagina

Crea prima il layout esterno, poi assegna a una regione un contenitore proprio solo quando ha bisogno di aree indipendenti. Collega le dimensioni a Data se devono poter essere controllate dagli utenti o dalla logica dell’applicazione. I normali separatori sono sufficienti se vuoi soltanto consentire agli utenti di ridimensionare le aree trascinandoli.

**Dati di esempio:** `05-nested_lab_data.tytx` fornisce i dati iniziali del Bag in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’UI; i binding gestiscono le modifiche successive.

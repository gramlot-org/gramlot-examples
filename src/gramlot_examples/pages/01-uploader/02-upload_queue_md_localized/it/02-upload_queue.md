# Coda di caricamento e metadati

Scegli due file e seleziona il nome di ciascuno nella coda. Inserisci un titolo e una descrizione per ognuno, poi seleziona di nuovo il primo file per visualizzare i suoi valori. **Upload** invia ogni file con i campi della relativa riga. Il modulo diventa di sola lettura quando inizia un trasferimento.

L’esempio usa il caricatore condiviso, un binding `selectedPath` e i normali controlli Gramlot con un datapath reattivo. L’applicazione dichiara i campi e li convalida durante l’operazione di caricamento. Conta i byte e restituisce i campi, ma **non** salva i contenuti dei file. Ogni file ha un limite di 1 MiB.

Per caricare i file serve un server che li accetti. Il server Kajenn e il server Python Uvicorn di `gramlot-gallery` accettano caricamenti. Anche l’esportazione serverless li accetta. Le gallerie pubbliche ospitate, gli altri server Python e il server Node.js/Bun non li accettano: in questi ambienti, **Upload** indica per ogni file «Il caricamento non è disponibile in questo ambiente». La riga nella parte superiore della pagina indica quale caso si applica; scegliere i file e modificare la coda funziona in entrambi.

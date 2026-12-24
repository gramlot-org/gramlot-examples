# Selezione · nessuna, singola e multipla

La griglia seleziona le righe in base a `selectionMode`. Il gruppo di opzioni sopra la griglia
scrive la modalità in Data, e la griglia la legge. L’elenco sotto la griglia mostra
ciò che la griglia pubblica.

## Prova

- Scegli **Multi** (l’impostazione predefinita). Fai clic su una riga, poi fai Ctrl/Cmd+clic su un’altra per selezionarla o deselezionarla; con Shift+clic selezioni l’intervallo a partire dalla prima riga. Ctrl/Cmd+A seleziona tutte le righe visibili.
- Leggi **selectedPkeys**: le identità delle righe selezionate, nell’ordine in cui sono state selezionate. **selectedId** è la riga corrente. **selected_description** elenca le descrizioni distinte. **selectionLength** conta le righe selezionate.
- Scegli **Single**. Un clic seleziona una riga e i tasti Su/Giù spostano la riga corrente. Le righe già selezionate restano selezionate fino al clic successivo.
- Scegli **None**. La selezione viene cancellata, i clic non selezionano nulla e l’elenco resta vuoto.
- Ordina una colonna oppure cerca con un filtro che esclude una riga selezionata: l’ordinamento mantiene la selezione, mentre una riga che esce dalla vista non fa più parte della selezione.

## Leggi il codice

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', rowHeaders=True,
    selectionMode='^.mode', selectedId='^.id', selectedPkeys='^.keys',
    selected_description='^.names', height='300px')
```

L’identità di una riga è l’etichetta del suo nodo (`r1`, `r2`, ...). Un percorso di pubblicazione
viene scritto solo quando la griglia lo dichiara: qui sono definiti `selectedId`, `selectedPkeys` e la
famiglia `selected_<field>`. `selectionLength` viene sempre scritto, accanto
agli altri percorsi della griglia. Gli altri percorsi, come `selectedIndex`, `selectedRowidx`,
`selectedNodes` e `selectedRowData`, funzionano allo stesso modo.

La griglia dichiara `selectionMode` e `selected_<field>`, quindi `frameGrid` li indirizza
alla griglia senza prefisso. I percorsi sono relativi al contenitore
`datapath`, quindi la pagina sotto la griglia li legge con `^.id`, `^.keys`, `^.names`
e `^.selectionLength`. La selezione non viene mai conteggiata come una modifica di editing.

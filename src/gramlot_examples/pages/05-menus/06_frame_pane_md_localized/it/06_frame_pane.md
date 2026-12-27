# Regioni dei frame e comandi

`framePane` riutilizza il layout di `borderContainer` ed espone `top`, `bottom`, `left`,
`right` e `center`. Il primo accesso crea un unico nodo Source reale di `contentPane`;
gli accessi successivi restituiscono lo stesso nodo. Una regione inutilizzata non occupa spazio. Le regioni accettano
contenuti ordinari e non creano automaticamente un menu.

| Regione | Esempi di contenuti |
| --- | --- |
| top | Due barre orizzontali indipendenti, sovrapposte verticalmente |
| left | Due barre verticali, in colonne adiacenti |
| right | Normali contenuti esplicativi |
| bottom | Un'altra barra orizzontale |
| center | Il destinatario del documento e un frame annidato |

```python
frame = root.framePane(height="520px")
frame.top.menu(presentation="bar").menuline("documenti:save")
editor = frame.center.contentPane(
    frameTarget=True, node_label="editor", selfsubscribe_save="receive")
```

Un solo nodo di contenuto centrale viene contrassegnato come `frameTarget=True`. Un comando cerca
il frame più vicino e pubblica su quel nodo. Se il destinatario manca o è duplicato,
l'invio viene impedito e viene mostrato un messaggio diagnostico; non si ricorre al frame esterno.

Fai clic su Top, Left o Bottom e confronta il mittente e il destinatario visualizzati. Poi fai clic
su Inner Save: cambia solo il risultato interno. Il destinatario esterno resta distinto,
anche se contiene il frame annidato. Maiusc+clic modifica il modificatore acquisito.

Il messaggio locale ha esattamente cinque campi: `sender`, `target`, `command`,
`parameters` e `modifiers`. Il mittente e il destinatario sono nodi Source attivi; i parametri
e i modificatori vengono acquisiti al momento dell'attivazione. L'esempio non aggiunge
ricerche nel DOM né un bus di messaggi globale alla pagina. Le barre del titolo delle finestre,
il trascinamento, il ridimensionamento e la modalità appartengono al successivo incremento per finestre di dialogo/flottanti, non al contratto di questo frame.

## Leggere la composizione

`main` dichiara il frame esterno e il suo destinatario centrale. `region_tools` popola le regioni circostanti; `nested_frame` assegna ai comandi interni un destinatario distinto. Confronta il destinatario riportato dopo aver fatto clic su un comando esterno e poi su Inner Save.

# 5. Contenuto del menu fornito dal resolver

Un menu gestisce direttamente il proprio resolver, senza una dichiarazione `dataRemote` o un ambito Data separato. Sia la voce Export del popup sia quella della barra degli strumenti usano:

```python
menu.menuline(caption="Export").menu(
    resolver="export_menu", resolver_document_id="^document.id",
    resolver_fail="^document.fail", cacheTime=30)
```

Il sottomenu viene caricato all'apertura. Le modifiche agli argomenti del resolver invalidano il contenuto: i menu visibili vengono ricaricati, mentre quelli chiusi attendono di essere aperti. Si applica il comportamento di cache già previsto da RpcResolver. Un menu permanente con un resolver viene caricato al montaggio.

L'endpoint restituisce un elenco ordinato di `Bag`; le etichette dei nodi fungono da identità stabili delle occorrenze. Questa lezione restituisce tutti e tre i tipi di record:

```python
result.setItem("current", None, kind="command", command="documenti:export",
    parameters=dict(id=document_id, format="PDF"), disabled="^document.locked")
result.setItem("separator", None, kind="separator")
result.setItem("formats", formats_bag, kind="submenu", caption="Other formats")
result.setItem("recent", None, kind="submenu", caption="Recent documents",
    resolver="recent_menu", resolver_document_id=document_id)
```

Altri formati è un Bag annidato già fornito. Documenti recenti ha un proprio resolver lazy, chiamato all'apertura del sottomenu. Un sottomenu sceglie una sola sorgente di contenuto. Un record di comando non ha un Bag figlio; un separatore accetta solo il proprio tipo.

I campi Checked, disabled e hidden possono contenere binding `^` nei record restituiti. Restano attivi dopo il caricamento e non richiedono un'altra richiesta. Le didascalie sono testo letterale; i dati del resolver non possono iniettare gestori di eventi eseguibili.

Prova il documento 0 per vedere **Nessuna voce**. Attiva l'errore del resolver e apri Export per vedere **Impossibile caricare / Riprova**. Il nuovo tentativo è esplicito, non automatico. Disattiva l'errore e riapri per ripristinare il funzionamento. L'endpoint e lo schema del Bag sono visibili in Python; gli effetti locali del ricevitore sono mostrati in logic.js.

## Leggere la composizione

`main` riutilizza `commands` per entrambe le presentazioni. `export_menu` restituisce il primo Bag; `recent_menu` viene chiamato solo all'apertura del suo sottomenu. Tieni distinte le tre responsabilità: Python crea Source, l'endpoint restituisce i dati del menu e la Logic del browser gestisce il comando scelto.

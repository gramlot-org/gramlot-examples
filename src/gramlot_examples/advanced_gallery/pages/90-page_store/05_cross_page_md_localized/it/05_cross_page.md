# Pubblicare su un'altra pagina

Il mittente è una finestra figlia connessa. Il destinatario è un iframe fratello con
un proprio PageStore. Entrambi appartengono allo stesso proprietario e condividono il socket
della galleria.

1. Apri **Apri finestra mittente**.
2. Copia **ID di questa pagina** dall'iframe destinatario nel campo **Pubblica su un'altra pagina → ID pagina destinataria** della finestra mittente.
3. Nella finestra mittente, inserisci il cliente 1 e fai clic su **Carica nella pagina destinataria**.
   Il destinatario mostra Mario Rossi. Il mittente mostra **Accettato**, ma il proprio
   record e il proprio stato rimangono invariati.
   **Pagina mittente** nel destinatario mostra l'ID pagina della finestra mittente.
4. Invia la chiave 99: la pubblicazione viene accettata, mentre il controller del destinatario
   scrive **Cliente non trovato** nel proprio Bag e mantiene il record precedente.
5. Sostituisci l'ID destinatario con un ID inesistente: il mittente mostra un rifiuto.
   Ripristina l'ID valido e invia la chiave 2 per verificare che la connessione sia ancora utilizzabile.

Il descrittore esistente seleziona lo store remoto:

```javascript
gramlot.publish(
    {topic: 'load_customer', server: true, pageId: targetPageId},
    {pkey}
);
```

Il trasporto conserva pageId del mittente separatamente da targetPageId.
La risposta di accettazione/errore torna al mittente; le modifiche a record/stato/errore
raggiungono il destinatario tramite il suo binder. Il server verifica la proprietà prima
di inoltrare la pubblicazione.

Il controller sottoscritto riceve separatamente il mittente convalidato dal payload:

```python
def load_customer(self, node, pkey, *, _subscription_metadata):
    sender_page_id = _subscription_metadata["pageId"]
    customer = self.data.get_node("customer")
    customer.set_attr({"status": "loading", "sender_page_id": sender_page_id})
    # Read the record and write the result to customer.record.
```

L'esempio mostra customer?sender_page_id tramite il suo normale binder.
I metadati identificano la finestra figlia che ha pubblicato, non la sua finestra principale né
il destinatario. Un payload client non può sostituire questo contesto fornito dal server.

L'input del destinatario è un ausilio didattico esplicito, non una credenziale del proprietario.
Il confine di proprietà vale anche tra connessioni principali indipendenti.
Le destinazioni sconosciute, scadute e non possedute restituiscono tutte lo stesso rifiuto per evitare
di rivelare l'esistenza della pagina di un altro proprietario.


Dopo aver caricato il record, il controller del server pubblica un evento verso il mittente:

```python
self.publish(
    "customer_loaded", {"pkey": pkey, "record": record},
    page_id=_subscription_metadata["pageId"],
)
```

Il mittente ha un normale controller del browser sottoscritto a quell'argomento:

```python
pane.dataController(
    """
    this.SET('.notification.record', record);
    this.SET('.notification.pkey', pkey);
    this.SET('.notification.sender', _subscription_metadata.pageId);
    """,
    subscribe_customer_loaded=True,
)
```

**Evento server** mostra questo ramo di notifica separato. Il record cliente associato al mittente
rimane invariato. Questo evento è indipendente dall'accettazione iniziale e dagli aggiornamenti del binder
del destinatario; usa lo stesso socket principale.
La chiave 99 non emette alcun evento customer_loaded, quindi la notifica precedente rimane.
La pubblicazione inversa accoda la consegna; non attende gli iscritti del browser.


**Evento server — ID PageStore** nella finestra figlia deve corrispondere a **ID di questa pagina**
dell'iframe destinatario. Il server genera metadata.pageId dal PageStore
che esegue publish; pageId esterno dell'evento rimane la destinazione del browser.
Il controller legge _subscription_metadata, indipendentemente dai campi del payload.

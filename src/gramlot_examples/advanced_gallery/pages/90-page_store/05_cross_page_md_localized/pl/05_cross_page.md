# Publikuj na inną stronę

Nadawca to połączone okno podrzędne. Odbiorca to element iframe sibling z własnym PageStore. Obaj należą do tego samego właściciela i udostępniają gniazdo galerii.

1. Otwórz **Otwórz okno nadawcy**.
2. Kopiuj **Ten identyfikator strony** z iframe odbiorcy do
   **Publikuj na inną stronę → Identyfikator strony odbiorcy** pole.
3. W nadawcy wprowadź klienta 1 i kliknij **Załaduj na stronie odbiorcy**.
   Odbiorca pokazuje Mario Rossi. Nadawca pokazuje **Zaakceptowano**, ale jego własny
   rekord i status pozostają niezmienione.
   **Opublikowano przez stronę** u odbiorcy pokazuje identyfikator strony okna nadawcy.
4. Wyślij klawisz 99: publikacja jest akceptowana, podczas gdy kontroler odbiorcy
   pisze **Klient nie znaleziony** do jego Bag i zachowuje poprzedni rekord.
5. Zastąp identyfikator odbiorcy nieistniejącym identyfikatorem: nadawca pokazuje odmowę.
   Przywróć ważny identyfikator i wyślij klawisz 2, aby zweryfikować, że połączenie pozostaje użyteczne.

Istniejący deskryptor wybiera magazyn zdalny:

```javascript
gramlot.publish(
    {topic: 'load_customer', server: true, pageId: targetPageId},
    {pkey}
);
```

Transport zachowuje pageId nadawcy oddzielnie od targetPageId. Odpowiedź akceptacji/błędu wraca do nadawcy; zmiany rekordu/statusu/błędu docierają do odbiorcy poprzez jego binder. Serwer sprawdza własność przed wysłaniem publikacji.

Zasubskrybowany kontroler otrzymuje zwalidowany nadawcę oddzielnie od ładunku:

```python
def load_customer(self, node, pkey, *, _subscription_metadata):
    sender_page_id = _subscription_metadata["pageId"]
    customer = self.data.get_node("customer")
    customer.set_attr({"status": "loading", "sender_page_id": sender_page_id})
    # Read the record and write the result to customer.record.
```

Przykład wyświetla customer?sender_page_id poprzez jego zwykły binder. Metadane identyfikują dziecko, które opublikowało, nie jego główne okno ani odbiorcę. Ładunek klienta nie może zastąpić tego kontekstu dostarczonego przez serwer.

Dane wejściowe odbiorcy to wyraźna pomoc dydaktyczna, a nie poświadczenie właściciela. Granica właściciela dotyczy również niezależnych połączeń głównych. Nieznane, wygasłe i nieposiadane miejsca docelowe mają tę samą odmowę, aby uniknąć ujawnienia istnienia strony innego właściciela.


Po załadowaniu rekordu kontroler serwera publikuje z powrotem do nadawcy:

```python
self.publish(
    "customer_loaded", {"pkey": pkey, "record": record},
    page_id=_subscription_metadata["pageId"],
)
```

Nadawca ma zwykły kontroler przeglądarki zasubskrybowany do tego tematu:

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

**Zdarzenie serwera** pokazuje tę oddzielną gałąź powiadomień. Powiązany rekord klienta nadawcy pozostaje niezmieniony. To zdarzenie jest niezależne od początkowej akceptacji i aktualizacji bindera odbiorcy; używa tego samego gniazda głównego. Klawisz 99 nie emituje customer_loaded zdarzenia, więc poprzednie powiadomienie pozostaje. Odwrotna publikacja umieszcza dostawę w kolejce; nie czeka na subskrybentów przeglądarki.


**Zdarzenie serwera — identyfikator PageStore** w oknie podrzędnym musi być zgodny z **Ten identyfikator strony**
iframe odbiorcy. Serwer generuje metadata.pageId z PageStore, który wykonuje publikację; zewnętrzny pageId zdarzenia pozostaje miejscem docelowym przeglądarki. Kontroler odczytuje _subscription_metadata niezależnie od pól ładunku.

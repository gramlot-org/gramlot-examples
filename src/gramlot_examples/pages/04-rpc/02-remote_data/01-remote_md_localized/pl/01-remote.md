# Załaduj zdalny fragment Source

**Spróbuj:** Wybierz Lamp, Desk lub Chair. Serwer tworzy wybrany fragment szczegółów; strona zastępuje tylko tę sekcję.

Wybór ładuje fragment strony stworzony przez hosta. Dowiesz się, kiedy żądać struktury za pomocą `remote` zamiast wartości za pomocą `dataRpc`. Metoda fragmentu pozostaje ustalona; jej parametry mogą się zmieniać.

**Używa:** Wiązania danych i deklaracyjnego zdalnego Source.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Wybierz zastąpienie Source, gdy host posiadał strukturę zawartości.

**Przed tą lekcją:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c11 · Wywołaj po kliknięciu](../01-server_calls/03-call_on_click.md).

## Przeczytaj stronę

Kontrolka `filteringSelect` zapisuje `.record_id`. `remote` należy do elementu details, a jego parametr z prefiksem następuje tę wartość. Python `@source` / JS `Page.registerSource('details')` deklaruje metodę fragmentu, która wypełnia root.

```python
details = pane.section("Waiting for the server", class_="card stack", id="details")
details.remote("details", record_id="^.record_id")
```

Fragment zawiera nagłówek i standardowy akapit. Zastępuje zawartość elementu, **zawartość**, nie zawierającą sekcję. Wcześniejsza zawartość pozostaje, podczas gdy zamiana jest w toku.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Metody Endpoint/fragment wykonują się tam; wiązania i wszelka Logic wykonują się w przeglądarce. Worker nie jest prywatnym serwerem.

## Spróbuj i przewidź wynik

1. Po pierwszej odpowiedzi oczekuj Lamp i „3 w magazynie".
2. Wybierz Chair: oczekuj Chair i „12 w magazynie". Wybierz Desk: oczekuj „0 w magazynie".
3. Na HTTP sprawdź `contentType: "source"`, `name: "details"`; brak kodu pobierania aplikacji lub wstawiania DOM.

## Zmień to i sprawdzaj siebie

Zmień zapasy Chair w `RECORDS` z 12 na 7 i przeładuj, następnie wybierz Chair.

**Odpowiedź:** zwrócony fragment mówi „7 w magazynie". Zmiana stałej źródłowej wymaga przeładowania hosta; to nie jest edytowana współdzielona baza danych.

## Ten sam przykład na różnych etapach

W wersji 0.2.14, `dataRpc` przyniósł wartość do predeklarowanego wyświetlacza. W wersji 0.2.16, `remote` może poprosić Page o skonstruowanie zawartości tego wyświetlacza. Usuwa jawną koordynację żądania fragmentu/montażu z kodu strony. To nie jest automatycznie krótsze dla każdego problemu: zachowaj `dataRpc` dla wartości, gdy klient już posiadał strukturę.

## Praktyka zaawansowana

Po podstawowej próbie wybierz nieprawidłowy rekord, edytując wartość opcji w **pliku źródłowym** i przeładowaniu. Najpierw zamonuj prawidłowy rekord, a następnie wybierz nieprawidłowy. Oczekuj, że poprzednia zawartość pozostanie i pojawi się błąd w konsoli. Przywróć opcję później. Nie wymyślaj zwrotnego wywołania błędu na zdalnym serwerze. Nazwa metody jest tutaj ustalona; jeśli pochodziłaby z Data, pusta lub null nazwa odrzuciłaby żądanie błędem i `_if` (na przykład `_if="record_id"`) to sposób, w jaki strona nie wysyła żądania, gdy nic nie jest wybrane.

Dla zagnieżdżonych fragmentów, metoda będąca właścicielem może zadeklarować inny `.remote(...)` w zwróconym Source. Każdy fragment ma swój własny czas życia; niniejsza strona nie twierdzi, że stanowi kompletne ćwiczenie fragmentów zagnieżdżonych.

## Ograniczenia i kolejny krok

Fragment jest typem Source, a nie punktem końcowym zwracającym tekst HTML. Jedno żądanie jest w locie dla elementu i jego odpowiedź zawsze się montuje: pierwsza zmiana podczas lotu czeka z parametrami i jest wysyłana, gdy odpowiedź przybywa, a późniejsze zmiany nic nie robią, gdy czeka się. Wolna odpowiedź może zatem pozostawić zawartość o jeden wybór za zaznaczeniem, aż do następnej odpowiedzi. Usunięcie elementu będącego właścicielem anuluje jego żądanie. Błąd zachowuje już zamontowaną zawartość i jest zgłaszany do konsoli; zdalne nie ma stylu dataRpc `_onError` zwrotnego.

Kontynuuj z [c13 · Zdalna zawartość w pamięci podręcznej](02-cached_remote.md). Zapoznaj się także z [przewodnikiem zawartości zdalnej](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) dla pełnej specyfikacji.

**Przykładowe dane:** `01-remote_data.tytx` dostarczają początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan interfejsu użytkownika; wiązania obsługują późniejsze edycje.

</details>

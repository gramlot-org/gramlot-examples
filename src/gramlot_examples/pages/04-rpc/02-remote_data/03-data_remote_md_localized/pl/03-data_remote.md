# Pobierz dane za pomocą dataRemote

**Spróbuj:** Porównaj menu na żywo z Read current value. Zmiana tabeli aktualizuje powiązany widok; jawna migawka pozostaje niezmieniona do momentu ponownego odczytu.

Menu ładuje się po przeczytaniu jego ścieżki Data. Dowiesz się jak `dataRemote` dostarcza wartości na żądanie. Przycisk odczytu kopiuje wartość zwracaną przez odczyt. Po wygaśnięciu pięciosekundowej pamięci podręcznej następny odczyt ponownie wywołuje; samo wygaśnięcie nie powoduje żadnego wywołania.

**Używa:** Powiązanie danych i program rozwiązujący wspierany przez punkt końcowy. Przykład w pamięci, a nie usługa bazodanowa.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Rozróżnij instalację programu rozwiązującego, pierwszy odczyt, odpowiedź i późniejsze odświeżenie.

**Przed tą lekcją:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c10 · Call on change](../01-server_calls/02-call_on_change.md), [c13 · Cached remote](02-cached_remote.md).

## Przeczytaj stronę

`dataRemote` instaluje program rozwiązujący w `.menu`. Sama instalacja nie wysyła wywołania: wywołanie następuje po przeczytaniu ścieżki, a `^.menu` odczytuje ją na początek.

```python
pane.dataRemote(".menu", "load_menu", cacheTime=5, table="^.table")
```

`sync` jest domyślnie true, jak w starszej wersji. Na HTTP odczyt czeka: synchroniczne żądanie zwraca odpowiedź, a wartość jest przechowywana w ścieżce bez powiadomienia konsumentów, ponieważ czytnik już ją ma. Strona jest zablokowana do czasu otrzymania odpowiedzi, a przeglądarki eliminują synchroniczne żądanie na głównym wątku. W Workerze bez serwera lub z `sync=False`, odczyt nigdy nie czeka: zwraca przechowywaną wartość (null przed pierwszym wywołaniem), uruchamia wywołanie, a odpowiedź jest zapisywana w ścieżce i ogłaszana `^` konsumentom. Przycisk Read current value wywołuje nazwaną Logic: `node.GET('.menu')` odczytuje ścieżkę i `node.SET('.read_value', ...)` wyświetla tę migawkę. Późniejsza odpowiedź aktualizuje Menu; nie zmienia ona wstecz już skopiowanej migawki. Przeczytaj `readMenu` w **logic.js** tab (klasa Logic z `03-data_remote.js`) obok źródła Python.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Workerze. Metody Endpoint/fragment wykonują się tam; powiązania i wszelka Logic wykonuje się w przeglądarce. Worker nie jest prywatnym serwerem.

## Spróbuj i przewidź wynik

1. Po otwarciu akapit odczytuje, a następnie wyświetla „Soup, Risotto, Fish“. Migawka odczytu jest pusta do momentu naciśnięcia przycisku.
2. Naciśnij Read current value w ciągu pięciu sekund od załadowania: migawka wyświetla przechowywane menu; nie jest potrzebne żadne dodatkowe wywołanie.
3. Wybierz Napoje: ponieważ stary resolver już się wykonał, jego zamiennik wykonuje się natychmiast, asynchronicznie, i Menu przyjmuje wartość „Woda, Lemoniada, Kawa“. Wcześniejsza migawka pozostaje niezmieniona do kolejnego jawnego odczytu.

## Zmień to i sprawdź samodzielnie

Aby wyizolować **instalację od pierwszego odczytu**, tymczasowo usuń `result.p("^.menu", id="menu")` deklarację w edytowalnej kopii. Zachowaj przycisk i `.read_value` wyświetlanie.

**Odpowiedź:** otwieranie instaluje resolver, ale nie wykonuje `load_menu`. Na HTTP pierwsze naciśnięcie przycisku wykonuje się synchronicznie i natychmiast wyświetla załadowane menu. W Worker lub z `sync=False`zwraca bieżącą pustą wartość i rozpoczyna wywołanie, a drugie naciśnięcie po odpowiedzi wyświetla menu. Żadne jawne pobranie ani await nie zostały dodane do strony.

## Ten sam przykład na różnych etapach

0.2.14 jawnie `dataRpc` wyzwala obliczenie Page i umieszcza jego wynik w Data. W 0.2.16 odczyt zadeklarowanej ścieżki Data może być obsługiwany przez resolver: nie musisz już samodzielnie koordynować „jeśli nieobecny lub wygasły, wywołaj i przechowaj“. Metoda endpointu pozostaje tego samego rodzaju metodą Page.

To jest wariant Data wspieranej serwerem, a nie automatyczne zastąpienie dla każdego RPC. Wybierz dataRpc dla akcji/callback'u błędu polecenia, remote dla zawartości Source i dataRemote dla wartości sterowanych odczytem. Zaawansowane ćwiczenia modyfikują tę samą stronę menu zamiast wprowadzać równoległy system żądań/stanu.

## Zaawansowana praktyka

Rozpocznij każdą próbę od przeładowania i sprawdź tylko `load_menu` wywołania w Network na HTTP. W środowisku Worker równoważne wywołania to wiadomości.

- **Wygaśnięcie, następnie odczyt (5).** Czekaj na pierwszą odpowiedź, następnie czekaj więcej niż pięć sekund bez zmian. Nie spodziewaj się wywołania sterowanego czasomierzem. Naciśnij Odczytaj bieżącą wartość: na HTTP wykonuje się synchronicznie i wyświetla nową wartość; z `sync=False`lub w Worker natychmiast wyświetla starą wartość i rozpoczyna odświeżenie. Odczytaj ponownie w oknie pamięci podręcznej: nie jest potrzebne dodatkowe wywołanie. Z `sync=False`odczytaj dwa razy podczas oczekiwania na celowo opóźnioną odpowiedź: tylko jedno wywołanie jest w transakcji.
- **Zero (0).** W wariancie bez automatycznego konsumenta z powyższego ćwiczenia zmień `cacheTime=5` na 0. Na HTTP każde kliknięcie wykonuje się synchronicznie i wyświetla świeży wynik. Z `sync=False`, pierwsze kliknięcie rozpoczyna wywołanie i zwraca wartość pustą; po jego zakończeniu następne kliknięcie wyświetla poprzedni wynik **i rozpoczyna inne wywołanie**. Zapisy bez cache'u nie wysyłają zdarzenia Data, dlatego trwale powiązany paragraf Menu nie ogłaszałby ukończonej odpowiedzi; nie mylić tego z niepowodzeniem transportu.
- **Raz (`None`, JS `null`, lub ujemnie).** Powtórzone odczyty: jedno wywołanie na zainstalowany resolver. Zmiana Table po jego wywołaniu: reaktywny argument zastępuje resolver, który wywołuje się natychmiast; „raz" nie oznacza na zawsze dla wszystkich kombinacji parametrów.
- **Niepowodzenie.** Zmień autorską wartość opcji Drinks na brakujący klucz, przeładuj, najpierw załaduj Dishes, a następnie wybierz ją. Spodziewaj się błędu konsoli podczas gdy ostatnie pomyślne menu pozostaje. Przywróć opcję. Brak niestandardowego callback'u błędu.
- **Warunek i czas życia.** W edytowalnej kopii dodaj włączone pole wyboru za pomocą `value="^.enabled", default=True` i `enabled="^.enabled", _if="enabled"`. Wyłączenie go usuwa resolver i zachowuje ostatnią wartość; już wysłane wywołanie nie jest anulowane i nadal zapisuje swoją wartość. Ponowne włączenie po wcześniejszym wywołaniu sprawia, że resolver zastępujący wywołuje się natychmiast. Usunięcie gałęzi Source posiadającej deklarację lub zamknięcie strony przerywa wywołanie w locie; przerwane wywołanie nic nie zapisuje. Te warunkowe deklaracje używają kodu wbudowanego i wymagają dozwolonego profilu CSP.

To są osobne zaawansowane testy, a nie wymagania wstępne do pierwszego odczytu menu. Sekwencja wydania kontynuuje się z przyszłymi uzgodnionymi funkcjami; rozszerzenie pełnej strony i kwalifikacja całego środowiska to osobne planowane prace.

## Limity i następny krok

Na HTTP odczyt z wygasłym cache'em czeka na świeżą odpowiedź; z `sync=False`, lub w Worker, odczyt nie jest na to obietnicą. `cacheTime` używa **sekund**, w przeciwieństwie do opóźnień kontrolera w milisekundach. `None` (JS null) lub ujemna wartość oznacza raz na instancję resolvera; 0 oznacza każdy jawny odczyt (z `sync=False`, odczyt podczas wywołania nie rozpoczyna innego wywołania). Niepowodzenia zachowują przechowaną wartość i nazywają deklarację: synchroniczny odczyt wyrzuca błąd czytelnikowi, asynchroniczne wywołanie trafia do konsoli.

`dataRemote` akceptuje `_onCalling` (wynik `false` nie wykonuje żadnego wywołania, a późniejszy odczyt próbuje ponownie), ale nie kopiuj dataRpc'a `_onResult` lub `_onError` na niego, ani nie używaj `_init`, `_onBuilt`, `_onStart` tam. Środowisko świadome uwierzytelniania jest wciąż wymagane dla chronionych metod. To menu w pamięci nie jest usługą bazy danych.

Kontynuuj z [sekwencją konfiguracji i wydania](https://gramlot.readthedocs.io/en/latest/docs/public/025-try.html). Patrz także [przewodnik zawartości zdalnej](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) wyjaśnia pełną umowę.

**Dane przykładowe:** `03-data_remote_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan interfejsu użytkownika; wiązania obsługują późniejsze edycje.

</details>

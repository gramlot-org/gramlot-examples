# Fragmenty zdalne z buforowaniem

**Spróbuj:** Przełącz się z Lamp na Spotlight, a następnie na Chair. Pierwsze dwa mają tę samą kategorię, więc licznik mounted-fragment pozostaje niezmieniony aż do Chair.

Ponownie odwiedź **Zdalne** z buforowaniem. Poproś tę samą zawartość ponownie i obserwuj licznik mounted-fragment: dowiesz się, jak niezmienionych wejść mogą ponownie wykorzystać bieżący fragment. Licznik mierzy montaże, nie wywołania sieciowe.

**Wykorzystuje:** Data binding i buforowaną zdalną Source. Reguła żądania i warunek gotowości `_if` pochodzą z bieżącego rdzenia.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Ponownie użyj ostatnio zamontowanego fragmentu, gdy odpowiednie wejścia pozostają takie same.

**Przed tą lekcją:** [b02 · Zmienna ścieżka danych](../../02-binding/01-paths_and_updates/02-variable_datapath.md), [c12 · Zdalne](01-remote.md).

## Przeczytaj stronę

Karta produktu wykorzystuje zmienną ścieżkę danych z b02. Fragment zależy od **kategorii**, nie od nazwy produktu: Lamp i Spotlight to oba oświetlenie. `_onRemote` uruchamia się po pomyślnym montażu.

```python
rules.remote("rules", category="^.category", _cachedRemote=True, _onRemote=ON_REMOTE)
```

**Zamontowane fragmenty** liczy pomyślne montaże, nie wysłane żądania. Nieudane żądanie wysyła ruch bez jego inkrementacji, a żądanie pominięte przez `_cachedRemote` nie wysyła żadnych. Aby sprawdzić pominięte wywołanie HTTP, sprawdź koperty sieciowe za pomocą `contentType: "source"` i `name: "rules"`; nie liczą bootstrap/main. Standalone zamiast tego używa komunikatów Worker.

Python buduje Source na serwerze; jego JavaScript'owy odpowiednik buduje ją na Node/Bun lub w standalone Worker. Metody Endpoint/fragment wykonują się tam również; binding i wszelka Logic wykonuje się w przeglądarce. Worker nie jest prywatnym serwerem.

## Spróbuj i przewidź wynik

1. Czekaj na reguły oświetlenia Lamp: Mounted fragments = 1.
2. Wybierz Spotlight: nazwa produktu się zmienia, reguły pozostają takie same, montaże pozostają 1 i nie powinno być wysłanych dodatkowych wywołań reguł.
3. Wybierz Chair i czekaj: montaże stają się 2 i pojawiają się reguły seating. Wróć do Lamp i czekaj: montaże stają się 3. To jest jedna cache ostatniego wyniku, nie słownik przechowujący wszystkie kategorie.

## Zmień to i sprawdź się

Usuń tylko `_cachedRemote=True` z deklaracji, przeładuj, czekaj na Lamp, a następnie wybierz Spotlight.

**Odpowiedź:** te same widoczne reguły są żądane/montowane ponownie i liczba staje się 2. Przywróć atrybut po tym. Obserwacje transportu porównaj osobno od liczby montażu.

## Ten sam przykład na różnych etapach

c12 zadeklarował reaktywną zamianę Source. Tutaj jeden `_cachedRemote=True` deklaracja eliminuje potrzebę pamiętania przez kod strony, które dane wejściowe wytworzyły aktualnie wyświetlany fragment i decydowania, czy należy wywołać ponownie. Kontekst produktu może się zmienić, podczas gdy istotne dla fragmentu dane wejściowe pozostają równe.

`_cachedRemote` porównuje nazwę metody i **migawkę TYTX parametrów wykonaną w momencie złożenia żądania**, z żądaniem w locie; gdy żaden nie jest w locie, z fragmentem zamontowanym ostatnio. Błąd nie zastępuje tego rekordu; fragment zamontowany z kodu z `gramlot.src.remoteSource` zastępuje. Mutacja Bag/obiektu w miejscu może zmienić następną migawkę, nawet jeśli jego tożsamość obiektu pozostaje ta sama. Zmiana kolejności kluczy obiektu może wytworzyć inną migawkę i dodatkowe wywołanie; żadna normalizacja niezależna od kolejności nie jest gwarantowana.

## Zaawansowana praktyka

Uruchom je osobno po próbie podstawowej. Załaduj ponownie między edycjami źródła, aby każda próba miała znany stan początkowy.

1. **Opóźnione A → B → A.** Pozwól Lamp/oświetleniu (A) zakończyć montaż. Powolne odpowiedzi w środowisku HTTP, wybierz Chair/meble (B), potem Lamp przed zakończeniem B. Oczekiwane: żądanie w locie nigdy nie zostanie anulowane. Zmiana z powrotem na Lamp nic nie wysyła podczas lotu: tylko oznacza węzeł. Gdy B odpowie, oznaczenie odrzuca odpowiedź: reguły siadania nie są montowane i `_onRemote` nie zostaje uruchomione. Węzeł następnie ponownie odczytuje bieżące Data i ocenia `_cachedRemote` ponownie. Lamp ma takie same parametry co fragment zamontowany ostatnio, więc nie wysłano żadnego żądania. Strona utrzymuje reguły oświetlenia, a montaże pozostają 1. Obserwuj dwa `rules` żądania w Network: samo licznik ich nie pokazuje.
2. **Modyfikowalne parametry.** Dodaj dane wejściowe z `value="^context.revision", default=1`i `context="=context"` do deklaracji zdalnej. Po montażu Lamp zmień wersję na 2 i pozostaw pole, potem wybierz Spotlight. Oczekiwane: parametr `=` sam nie jest wyzwalaczem, ale następujący przełącznik kontekstu odczytuje zmodyfikowany Bag i wysyła nowe wywołanie reguł. Metoda fragmentu już ignoruje nieużywane pola słowa kluczowego/obiektu; widoczny tekst pozostaje taki sam, a montaże stają się 2. To porównanie migawek, nie porównanie tego samego obiektu.

Dla `_if`dodaj pole wyboru danych boolean i `enabled="^enabled", _if="enabled"` do deklaracji w osobnej kopii. `_if` jest warunkiem gotowości: po jednym montażu wyłączenie go nie wysyła żądania, nic nie anuluje i pozostawia zawartość taką, jaka jest; włącz to, aby wznowić. `_else` byłby uruchamiany jako kod wbudowany, podczas gdy warunek jest fałszywy. Przetestuj okres życia żądania poprzez obserwację, nie przez dodawanie stanu sieciowego ani cache do aplikacji.

## Limity i następny krok

`_onRemote` i kod warunkowy wymagają profilu CSP wbudowanego. Fałsz `_if` nie wykonuje żadnego żądania, nic nie anuluje i może być uruchamiany `_else`. Ta lekcja utrzymuje stałą nazwę metody: `remote("rules", category="^.category", ...)` zmienia kategorię, zawsze wywoływując `rules`. Nazwa może być również wskaźnikiem takim jak `remote("^method", ...)`: metoda jest wówczas odczytywana z Data i czytelnik Source nie widzi już, która metoda jest uruchamiana. Pusta lub zerowa nazwa odrzuca żądanie z błędem, więc napisz `_if` aby nie wykonywać żadnego żądania, gdy żadna metoda nie jest wybrana. Semantyka żywych mutacji atrybutu Source pozostają poza zakresem tej lekcji.

Kontynuuj z [c14 · Data remote](03-data_remote.md). Zobacz też [przewodnik zdalnej zawartości](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) wyjaśnia pełną umowę.

**Przykładowe dane:** `02-cached_remote_data.tytx` udostępniają początkowy Bag w Pythonie i JavaScripcie. Domyślne interfejsy inicjują stan interfejsu użytkownika; wiązania obsługują późniejsze edycje.

</details>

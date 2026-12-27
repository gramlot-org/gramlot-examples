# Połączona strona

**Spróbuj tego:** Zmień ilość i opcje, następnie poproś o wycenę. Suma lokalna aktualizuje się natychmiast po edycji; ostatnia wycena serwera pozostaje widoczna do następnego pomyślnego żądania.

Mały formularz zamówienia łączy pola, sumę i podgląd SVG. Zacznij od **Część lokalna 0.2.0**, gdzie powiązania i kontrolery aktualizują stronę.

Po **Endpoint** i **Zadzwoń po kliknięciu**, wróć do **Sekcji wyceny 0.2.14**. Wysyła te same dane wejściowe tylko po poproszeniu o wycenę; nieudane żądanie zachowuje poprzednią wycenę.

**Używa:** Powiązania lokalne i kontrolery najpierw; wywołania endpoint z `dataRpc` później. Układ modułu pochodzi z wersji 0.2.5. Brak trwałości zamówienia.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Wyjaśnij najpierw stronę lokalną, następnie ponownie odwiedź te same dane wejściowe, aby poprosić o wynik serwera i obsłużyć jego niepowodzenie.

**Przed tą lekcją:** [b03 · Settery i wartości domyślne](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b05 · Pole wyboru i przycisk opcji](../../02-binding/02-editing/02-checkbox_radio.md), [b07 · Powiązane SVG](../../02-binding/03-presentation/02-bound_svg.md), [b08 · Zamrożenie](../../02-binding/01-paths_and_updates/04-freeze.md), [c01 · Formuła](../01-logic/01-formula.md), [c03 · Logika nazwana](../01-logic/03-named_logic.md), [c06 · Kontroler przycisków](../02-actions/01-button_controller.md). Te warunki wstępne wspierają etap lokalny. Wróć do sekcji 0.2.14 dopiero po [c09 · Endpoint](../../04-rpc/01-server_calls/01-endpoint.md) i [c11 · Zadzwoń po kliknięciu](../../04-rpc/01-server_calls/03-call_on_click.md).

## Przeczytaj stronę

To jest **Historia lokalna 0.2.0**, z zachowanym układem modułu logiki 0.2.5. Przykład inicjalizuje podpis, flagi radia i wybór prezentu; wartości domyślne inicjalizują ilość i edycję na żywo. Formuły wyprowadzają sumę/promień i nazwany `paint` kontroler wybiera kolor. Przycisk Naciśnij obsługuje swoje zdarzenie, podczas gdy pasek poleceń obsługuje zamrażanie i rozmrażanie; Logika znajduje `later` i `notes` węzły ich `nodeId` z `gramlot.src.builder.nodeById`.

```python
pane.dataFormula(".total", "quantity * (large ? 3 : 1) + (gift ? 5 : 0)",
                 quantity="^.quantity", large="^.size.large", gift="^.gift", _init=True)
```

Podpis pochodzi z `01-end_to_end_data.tytx` przed renderowaniem. Nie przybywa późno przez sieć. Sekcje SVG i zamrażania to opcjonalna głębia lokalna: żadna nie jest wymagana do późniejszego żądania serwera. Pozostaw osobno oznaczoną sekcję wyceny samą podczas tego pierwszego przejścia; nie wysyła żądania przy uruchomieniu ani gdy pola się zmieniają.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Powiązania, akcje i dowolna Logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python. Przeczytaj **logic.js** zakładkę (klasę Logic z `01-end_to_end.js`) obok źródła Python.

## Spróbuj i przewidź wynik

Pierwsze przejście: rdzeń 0.2.0, używając tylko sekcji lokalnych.

1. Początkowo oczekuj „Opowieść strony", ilość 2, Mały, brak prezentu, razem 2 i promień 28.
2. Wybierz Duży, następnie Zawinięcie prezentu: razem staje się 11, promień 64, a farba robi koło czerwone, ponieważ razem jest większe niż 10.
3. Naciśnij z Shift: „Naciśnięto 1 raz" i „z Shift". Zablokuj, usuń notatkę, następnie odblokuj: lista przechodzi z dwóch widocznych notatek do jednej przy odblokowaniu.

## Zmień to i sprawdź się

Przeładuj i zmień ilość na 3, opuszczając pole, podczas gdy Mały i brak prezentu pozostają wybrane.

**Odpowiedź:** razem 3 i promień 32. Następnie wybierz Duży: razem 9 i promień 56. Wyjaśnij łańcuch wejście → Data → formuła → wskaźnik SVG; nie ma jawnej procedury aktualizacji koła.

## Wróć po c09/c11: krok serwera 0.2.14

Przeładuj przed tym testowaniem. Pierwszy etap pozostaje powyżej: ten sam formularz zawiera ilość, rozmiar i prezent, a lokalna formuła nadal kieruje całkowitą/promieniem/kolorem. Nowa sekcja deklaruje przycisk i osobny wyświetlacz wyniku/błędu:

```python
quotes.button("Request quote", type="button", id="request-quote").dataRpc(
    "quote", result_path=".quote", quantity="=.quantity",
    large="=.size.large", gift="=.gift",
    _onResult="this.SET('.quote_error', null)",
    _onError="this.SET('.quote_error', error.code + ': ' + error.message)")
```

`quote` to metoda punktu końcowego na Page, nie na Logic przeglądarki. Python używa
`@endpoint`; JS używa `Page.registerEndpoint('quote')`. Odrzuca null lub ilość poniżej jeden, następnie zwraca liczbę. Host wykonuje tę metodę (w samodzielnym środowisku JS, Worker jest tym hostem). Nie zapisuje zamówienia.

Argumenty `=` są odczytywane, gdy przycisk żąda wyceny. Nie wyzwalają żądań podczas edycji i nie są zamrożonymi kopiami wartości początkowych. `result_path`
pisze `.quote`; wyświetlacz następuje `^.quote`. Pomyślna odpowiedź czyści poprzedni błąd poprzez `_onResult`. Awaria pisze `.quote_error` poprzez
`_onError` i pozostawia ostatnią pomyślną wycenę bez zmian. **Wycena serwera to migawka, nie żywa obietnica dla aktualnie edytowanych pól.**

### Prognozuj, żądaj, zawiedź i przywróć

1. Po przeładowaniu, lokalnie razem wynosi 2, a wycena serwera/błąd żądania są puste.
   Żaden `quote` punkt końcowy nie został wywołany.
2. Żądaj wyceny: oczekuj 2. Wybierz Duży i Zawinięcie prezentu: lokalnie razem staje się 11,
   ale wycena serwera pozostaje 2. Żądaj ponownie: staje się 11.
3. Ustaw Ilość na 0, opuść pole i żądaj: lokalnie razem wynosi 5, serwer
   wyświetla `application_error: Choose at least one item`i jego ostatnia wycena
   pozostaje 11. Wyczyszczenie Ilości również wysyła null i jest odrzucane przez ten punkt końcowy.
4. Ustaw ilość na 3, opuść pole i wyślij żądanie. Oczekuj wyceny 14 i pustego
   pola błędu. Dotychczasowy obraz SVG i lokalne kontrolki działają przez cały czas.

Jeśli badasz ruch sieciowy, policz tylko `contentType: data`, `name: quote`: załadowanie początkowego Source to inne wywołanie. W środowisku Worker żądanie używa jego transportu, niekoniecznie HTTP.

### Niezależne ćwiczenie zmiany źródła

Dodaj stałą opłatę za dostawę 4 do **zwróconej liczby punktu końcowego tylko**:

```python
return quantity * (3 if large else 1) + (5 if gift else 0) + 4
```

W równoważniku JS dodaj `+ 4` do `quote`wyrażenia zwracanego. Zachowaj lokalną formułę, deklarację żądania i niezmienionym wyświetlanie powiązane. Przeładuj, wybierz Large i Gift wrap przy ilości 2, a następnie wyślij żądanie.

**Odpowiedź:** suma lokalna pozostaje 11; wycena serwera staje się 15. Nie jest potrzebny nowy nasłuchiwacz zdarzeń, serializacja żądania ani kontroler kopiowania wyniku. Ilość 0 jest nadal odrzucana i zachowuje 15. Przywróć oryginalny punkt końcowy po ćwiczeniu. Dwie kalkulacje są celowo zachowywane, aby porównać podgląd klienta i wynik hosta, a nie oferowane jako udostępniana implementacja cennika produkcji.

## Ten sam przykład na różnych etapach

| Etap | Co się uruchamia | Co autor uczestnika tworzy |
| --- | --- | --- |
| 0.2.0 lokalna historia | Powiązania przeglądarki, formuła, logika nazwana paint/button | Jedno lokalne obliczenie; wskaźniki go ponownie wykorzystują do tekstu i SVG. Na tym etapie nie istnieje wycena serwera. |
| 0.2.5 układ modułu utrzymywanego | Logika nazwana przeglądarki obok strony Python | Wspólny moduł Logic dla obu stron języka; zmienia to organizację, a nie wcześniejszy wynik lokalny. |
| 0.2.14 rozszerzenie | Punkt końcowy Page gdy uruchamia się nowy przycisk | Reguła punktu końcowego, `dataRpc`, wskaźnik wyniku i małe wywołania zwrotne błędu/sukcesu. Gramlot jest właścicielem transportu i przypisania wyniku. |

Zachowanie wcześniejszego etapu czyni dodaną odpowiedzialność widoczną. Nowsza strona ma więcej kodu, ponieważ robi więcej; uproszczeniem jest to, że wywoływanie hosta nie wymaga aplikacyjnego oprzyrządowania żądań ani ręcznej synchronizacji wyświetlania wyniku. Punkt końcowy nie zastępuje całkowicie adekwatną lokalną formułę, aby tylko skrócić przykład.

Na **0.2.16**, porównaj [c12 · Remote](../../04-rpc/02-remote_data/01-remote.md)
gdy host musi skonstruować fragment Source, lub [c14 · Data remote](../../04-rpc/02-remote_data/03-data_remote.md)
gdy wartość Data powinna załadować się leniwie przy odczytaniu. Ta jawna akcja wyceny potrzebuje wartości teraz, więc używa `dataRpc`; strona nie łączy wszystkich trzech mechanizmów.

## Ograniczenia i następny krok

To jest przykład nauczania arytmetyki, a nie trwałość, rezerwacja zapasu ani przepływ zamówienia produkcyjnego. Strona serwera jest świeża dla każdego żądania; parametry żądania niosą wartości, a przeglądarka Data przechowuje zwróconą migawkę. W c08 nie ma zdalnego Source ani leniwego resolwera. Formuły/callbacki inline wymagają określonego profilu CSP. Zamknięcie/usunięcie zwalnia dostawców/słuchaczy; lekcja nie uwzględnia każdego przypadku brzegowego związanego z czasem, transportem lub cyklem życia.

Na **pierwszym lokalnym przebiegu**, kontynuuj z [c15 · Lifecycle](../03-events/02-lifecycle.md), następnie projekcja i wymiana Data przed c09–c11. Po powrocie do **rozszerzenia 0.2.14**, kontynuuj z osobno oznakowaną sekcją 0.2.15 Source-auth w c11, następnie c12–c14 w 0.2.16. Zobacz też
[przewodnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080)
zawiera pełny kontrakt. Nie instaluj starych pakietów, aby wykonać te etapy.

**Przykładowe dane:** `01-end_to_end_data.tytx` dostarczają początkowy Bag w Pythonie i JavaScript. Domyślne interfejsy inicjują stan interfejsu; wiązania obsługują późniejsze edycje.

</details>

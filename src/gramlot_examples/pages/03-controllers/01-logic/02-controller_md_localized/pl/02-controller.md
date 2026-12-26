# Kontrolery danych

**Spróbuj tego:** Zmień nazwę, wyślij żądanie i spróbuj opóźnionego wejścia. Każda sekcja pokazuje inny powód, dla którego kontroler się uruchamia; liczniki sprawiają, że te wyzwalacze są widoczne.

Kontroler reaguje na zmiany danych i zapisuje inne wartości. Dowiesz się, kiedy użyć kontrolera do akcji, a kiedy formułę do wyniku. Jego filtr ścieżki rozróżnia, gdzie nastąpiła zmiana, a nie kto ją dokonał.

**Zastosowania:** Wiązanie danych i lokalne kontrolery.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Wybierz kontroler do efektu i zidentyfikuj jego wyzwalacz.

**Przed tą lekcją:** [c01 · Formuła](01-formula.md).

## Przeczytaj stronę

A `dataController` uruchamia kod dla efektów. W kodzie wstawianym, `this` jest jego węzłem Source; `this.SET` zapisuje względne dane. Pierwszy kontroler zapisuje `.invalid`, którego wskaźnik steruje ostrzeżeniem.

```python
check.dataController("this.SET('.invalid', !name.trim())", name="^.name", _init=True)
```

Przycisk żądania uruchamia ścieżkę danych, a nie żądanie HTTP. Kontroler wyszukiwania czeka 400 ms po ostatniej edycji. Zegar działa na `_onStart` i powtarza się co `_timing` sekund; 0 wyłącza powtórzenie.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i wszelka logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Wyczyść nazwę: pojawia się ostrzeżenie; wpisz Ada: znika.
2. Naciśnij Wyślij żądanie dwa razy: licznik lokalny wynosi 2, bez wywołania serwera.
3. Wpisz wyszukiwanie szybko i pauzuj: „Wyszukiwanie…“ pojawia się po debounce. Ustaw interwał na 0: kolejne okresowe impulsy się zatrzymują.

## Zmień to i sprawdź się

Zmień `_delay=400` na `_delay=800`, przeładuj i wpisz inne zapytanie.

**Odpowiedź:** ostatni tekst pojawia się po około 800 ms ciszy, raz; żadna rzeczywista usługa wyszukiwania nie jest kontaktowana. Timing to przybliżone planowanie przeglądarki, a nie precyzyjny zegar.

## Ten sam przykład na różnych etapach

e13 używa tego samego `_timing` na kontrolerze do przesunięcia koła SVG przez atrybuty Source. Dla powtórzenia efektu kontrolera dostawca jest właścicielem czyszczenia timera, dzięki czemu autorzy strony nie mają uchwyt timera ani `clearInterval`. Tutaj kontroler zapisuje dane; kontroler e13 zapisuje atrybuty Source.

## Zaawansowane: filtruj zmienioną ścieżkę (0.2.0)

Sekcja opcjonalna używa nazwanej logiki z `02-controller.js`. Dwa kontrolery obserwują `.filter.name`, a dwa obserwują Bag `.filter.address`; każda para różni się tylko `_userChanges`. Zacznij od przeładowania: wszystkie liczniki to zero.

1. Edytuj śledzaną nazwę, a następnie opuść pole: name_exact/name_all staną się 1/1.
2. Naciśnij SET nazwę: oba stają się 2/2. Programowe zapisy do dokładnej ścieżki również się kwalifikują.
3. Zamień zawierającą Bag: name_all staje się 3 i address_all staje się 1, podczas gdy dokładne liczniki pozostają 2 i 0.
4. Zmień adres dziecka: address_all staje się 2; address_exact pozostaje 0, ponieważ `.filter.address.city` leży poniżej obserwowanego `.filter.address`.

Ćwiczenie: zmień `_userChanges=True` na False na dokładnym obserwatorze, przeładuj i powtórz. **Odpowiedź:** ten obserwator teraz akceptuje zdarzenia kontenera/dziecka, tak jak robi to sparowany niefiltrowany obserwator. Flaga nie jest detektorem człowieka versus kodu. Kopia Data Bag używana do zastępowania to zwykły Data, a nie równoległy magazyn stanu.

## Ograniczenia i następny krok

`requests` na tej stronie zlicza wyzwolone zdarzenia lokalne. Zaawansowany `_userChanges` liczniki są oddzielne od `requests`: filtrują zmiany dokładnej ścieżki, w tym zapisy programowe, a nie tożsamość człowieka versus kodu.

Kontynuuj z [c03 · Logika nazwana](03-named_logic.md). Zobacz też [przewodnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) wyjaśnia pełną umowę.

**Przykładowe dane:** `02-controller_data.tytx` dostarczają początkową Bag w Pythonie i JavaScript. Domyślne interfejsy inicjalizują stan interfejsu użytkownika; wiązania obsługują późniejsze edycje.

</details>

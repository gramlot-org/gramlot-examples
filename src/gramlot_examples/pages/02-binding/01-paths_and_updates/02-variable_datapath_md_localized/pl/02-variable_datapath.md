# Przełączanie rekordów

**Spróbuj tego:** Wybierz Adę, edytuj jej imię, a następnie wybierz Alana i wróć. Jedna karta podąża za wybraną ścieżką danych; każdy rekord przechowuje swoje własne wartości.

Jedna karta może wyświetlać różne rekordy. Zmień jej kontekst Data i obserwuj, jak wszystkie jej pola przełączają się razem: dowiesz się, jak zmienna `datapath` unika przebudowywania karty.

**Używa:** Source, Data, wskaźników i natywnego wiązania. Brak wywołań punktu końcowego.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Retargetuj całą kartę, zmieniając jej kontekst Data.

**Przed tą lekcją:** [b01 · Wskaźniki](01-pointers.md), [b04 · Natywna edycja](../02-editing/01-native_editing.md).

## Przeczytaj stronę

Kontrolka `filteringSelect` przechowuje **ciąg ścieżki**, taki jak `people.alan`w `current`. Karta `datapath="^current"` podąża za tym wyborem; wszystkie `.name`, `.field` i `.born` rozwiązują się w wybranym rekordzie.

```python
card = pane.article(datapath="^current", class_="card stack")
card.h2("^.name", id="name")
card.textbox(lbl="Edit the name of this record", value="^.name", id="name-field")
```

Rekordy są ładowane jako zagnieżdżona Bag z `02-variable_datapath_data.tytx`. Kontrolka `filteringSelect` używa `default="people.ada"` dla swojego kontekstu początkowego.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i jakakolwiek Logic wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Zacznij od Ady Lovelace, Mathematics, 1815.
2. Wybierz Alana, edytuj jego imię na „A. M. Turing“ i opuść pole.
3. Wybierz Grace, a następnie ponownie Alana: jego edytowane imię pozostaje; rekord Grace jest niezmieniony.

## Zmień to i sprawdź się

Dodaj osobę pod `people` w pliku Data z `name`, `field` i `born`. Dodaj pasującą ścieżkę i podpis do `values`przeładuj i wybierz.

**Odpowiedź:** selektor zapisuje nową ścieżkę do `current` i ta sama karta wyświetla nowy rekord. Nie są potrzebne oddzielne obsługi dla trzech wyświetlaczy lub pola edycji.

## Ten sam przykład na różnych etapach

W porównaniu z ustalonym kontekstem z b01, jedna zmienna `datapath` retargetuje te same deklaracje razem. W późniejszej lekcji 0.2.16 c13 ta sama technika wybiera produkt, podczas gdy zdalne reguły zależą tylko od jego kategorii.

## Ograniczenia i następny krok

Wybrana wartość musi być ścieżką Data, a nie obiektem rekordu. Przeładowanie rekonstruuje rekordy początkowe; lokalne edycje nie są trwałe. Puste/zerowe konteksty to zaawansowany przypadek referencyjny, a nie nowy edytor rekordów.

Kontynuuj z [b03 · Settery i wartości domyślne](03-setters_and_defaults.md). Zobacz też [poradnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) wyjaśnia pełną umowę.

**Przykładowe dane:** `02-variable_datapath_data.tytx` dostarcza początkową Bag w Pythonie i JavaScripcie. Domyślne interfejsy inicjują stan UI; powiązania obsługują późniejsze edycje.

</details>

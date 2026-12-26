# Tabele z nagłówkami i sumami

**Spróbuj tego:** Sprawdź sumę wiersza i sumy końcowe. W swojej kopii dodaj region do ROWS: pętla i obliczenia uwzględnią go automatycznie.

Tabela z nagłówkami, wierszami i sumą. Dowiesz się, jak zamienić mały zestaw danych w czytelną tabelę bez powtarzania deklaracji wierszy.

**Zastosowania:** Source i natywny HTML/SVG. Bez wiązania danych.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Pochodne wiersze i sumy z jednego stałego zestawu danych.

**Przed tą lekcją:** [e03 · Listy](03-lists.md). 

## Przeczytaj stronę

`ROWS` zawiera North (12, 8), South (9, 11) i West (15, 6). `thead`, `tbody` i `tfoot` określają strukturę tabeli; `scope` identyfikuje nagłówki wierszy/kolumn. Python oblicza `q1 + q2` przed napisaniem każdej komórki.

```python
for value in (q1, q2, q1 + q2):
    row.td(str(value))
```

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Powiązania, akcje i wszelka logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Sprawdź sumy wierszy: 20, 20 i 21.
2. Sprawdź stopkę: Q1 = 36, Q2 = 25, suma = 61. Wyjaśnij, dlaczego obie sumy używają tych samych krotek.

## Zmień to i sprawdź się

Dodaj `("East", 2, 3)` do `ROWS` i przeładuj.

**Odpowiedź:** nowe sumy wierszy 5; stopka staje się 38, 28 i 66. Żadna arytmetyka specyficzna dla komórki nie wymaga edycji, ponieważ pętla i sumy czytają powiększony zestaw danych.

## Ten sam przykład na różnych etapach

W późniejszej lekcji 0.2.0 c01 ta sama idea obliczonej sumy staje się `dataFormula`: zmiany danych Input i framework planuje ponowne obliczenie. Stare obliczenie statyczne pozostaje ważne dla stałego raportu.

## Ograniczenia i następny krok

Sumy są ustalone w wbudowanym Source. Edycja stałej wymaga przebudowy/przeładowania; nie ustanawia formuł na bieżąco.

Kontynuuj za pomocą [e06 · Formularze](../02-native_controls/01-forms.md). Zobacz też [dokumentacja autorstwa](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) wyjaśnia pełną umowę.

</details>

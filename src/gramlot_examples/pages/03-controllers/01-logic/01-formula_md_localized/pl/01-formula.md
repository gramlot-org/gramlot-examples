# Oblicz wartość za pomocą dataFormula

**Spróbuj:** Zmień cenę lub ilość i obserwuj obliczone wyniki. Zmiana tylko VAT nie przelicza Gross: jego = wskaźnik jest odczytywany przy następnej zmianie sumy.

Formuła oblicza wynik z pól. Dowiesz się, które wejścia wyzwalają obliczenie, a które są tylko do odczytu podczas jej wykonania: `^` śledzi zmiany, podczas gdy `=` dostarcza bieżącą wartość.

**Wykorzystuje:** Wiązanie danych i formuły.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Oddzielić zależności obliczeń od wartości odczytywanych tylko podczas wykonania.

**Przed tą lekcją:** [b01 · Wskaźniki](../../02-binding/01-paths_and_updates/01-pointers.md), [b03 · Settery i wartości domyślne](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b04 · Edycja natywna](../../02-binding/02-editing/01-native_editing.md).

## Przeczytaj stronę

Pierwszy `dataFormula` oblicza cenę × ilość na `.total`; gross zależy od total ale tylko **odczytuje** VAT. Formuła dla size wykorzystuje `_if`/`_else`. `_init=True` oblicza się po zainstalowaniu początkowych Data i wartości domyślnych.

```python
pane.dataFormula(".total", "price * quantity", price="^.price", quantity="^.quantity", _init=True)
```

Formuła zwraca swój wynik; dostawca go zapisuje. Wyrażenie JavaScript działa w przeglądarce, nawet wewnątrz ciągu Python. Ścieżka wyniku jest naga, nie `^.total`.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i wszelka Logic wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Początkowo cena 12.5 × ilość 4 daje total 50, gross 60 i „mała zamówienie".
2. Zmień VAT z 0.2 na 0.1: gross pozostaje 60.
3. Zmień ilość na 8: total staje się 100 i gross 110; size pozostaje „mała zamówienie" ponieważ warunek to **większe niż** 100.

## Zmień to i sprawdź się

Zmień `vat="=.vat"` na `vat="^.vat"`, przeładuj i zmień tylko VAT na 0.1.

**Odpowiedź:** gross teraz staje się 55 natychmiast. VAT stał się wyzwalaczem. Treść formuły nie zmienia się; jedna deklaracja zmienia śledzenie zależności.

## Ten sam przykład na różnych etapach

Wcześniej e05 obliczał sumy raz podczas budowania Source. W wersji 0.2.0, `dataFormula` deklaruje co przeliczać i które ścieżki to wyzwalają. W porównaniu z kontrolerem, który jawnie wywołuje `this.SET('.total', price * quantity)`, treść formuły tylko zwraca `price * quantity`; deklaracja docelowa jest właścicielem zapisu. To dwie formy w ramach tej samej wersji, a nie wyimaginowana późniejsza wersja.

## Ograniczenia i następny krok

Formuła jest dla wartości pochodnej; użyj kontrolera dla efektów. VAT tutaj to ułamek (0.2), podczas gdy c09 później używa procent (22); nie kopiuj liczby bez zmian.

Kontynuuj z [c02 · Kontroler](02-controller.md). Przewodnik [wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) wyjaśnia pełną umowę.

**Przykładowe dane:** `01-formula_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjalizują stan interfejsu; binding obsługuje późniejsze edycje.

</details>

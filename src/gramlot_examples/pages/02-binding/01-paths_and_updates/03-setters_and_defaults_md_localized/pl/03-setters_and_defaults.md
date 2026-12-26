# Domyślne wartości i settery

**Spróbuj:** Porównaj zainicjowane wartości poniżej. Domyślne wartości wypełniają brakujące dane; dataSetter zapisuje jawnie i jest następnie usuwany ze Source. Ta lekcja celowo demonstruje tę różnicę.

Pola zaczynają się wartościami dostarczonymi przez settery i domyślne wartości. Dowiesz się, kiedy te wartości są stosowane i dlaczego istniejące zero różni się od brakującej wartości.

**Zastosowania:** Source, Data, wskaźniki i natywne powiązania. Bez wywołań punktu końcowego.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Przewidź kolejność inicjalizacji i rozróżnij brakującą wartość od zera.

**Przed tą lekcją:** [b01 · Wskaźniki](01-pointers.md).

## Przeczytaj stronę

Settery uruchamiają się przed pierwszym renderowaniem, rodzice przed potomkami w kolejności Source. Późniejszy `.customer` setter wygrywa, więc pierwszy wyświetlacz to Grace Hopper. Zagnieżdżony słownik shipping dostarcza London.

```python
form.numberTextBox(lbl="Quantity (default 1)", value="^.quantity", default=1, id="quantity")
form.textbox(lbl="Note (default_value wins over default)", value="^.note", default_value="No note", default="Never used", id="note")
```

`default_value` wygrywa nad `default`; domyślne wartości wypełniają ścieżki null/missing, nie `0`, `False` lub `""`. `attr_currency="EUR"` ustawia metadane w węźle Data price; `^.price?currency` je odczytuje.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Powiązania, akcje i wszelka Logic wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Przed edycją przewidź Customer = Grace Hopper, Quantity = 1, Note = No note, Price = 12.5, Currency = EUR i City = London.
2. Znajdź późniejszy setter poniżej formularza: pozycja wizualna nie opóźnia inicjalizacji.

## Zmień i sprawdź siebie

Usuń tylko późniejszy `.customer` setter i dodaj `pane.dataSetter(".quantity", 0)`.

**Odpowiedź:** po przeładowaniu Customer to Ada Lovelace a Quantity to 0. Wcześniejszy customer setter teraz wygrywa; domyślna wartość quantity nie może zastąpić rzeczywistego zera.

## Ograniczenia i następny krok

To są domyślne wartości czasu kompilacji, nie domyślne wartości rekordu/nowego rekordu lub automatyczne uzupełnianie za każdym razem, gdy użytkownik wyczyści kontrolę. Ścieżki docelowe to bare Data paths, nie `^` wskaźniki lub `?attr` destinacje.

Kontynuuj z [b04 · Natywna edycja](../02-editing/01-native_editing.md). Przewodnik [powiązań danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-045) wyjaśnia pełną umowę.

</details>

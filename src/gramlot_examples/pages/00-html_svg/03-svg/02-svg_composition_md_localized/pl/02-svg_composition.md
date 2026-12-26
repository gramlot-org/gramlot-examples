# Skomponuj scenę SVG

**Spróbuj:** Znajdź powtarzające się domy, drzewa i kwiaty. Każda mała metoda otrzymuje pozycję; pętle ponownie wykorzystują te metody, aby utworzyć jedną scenę.

Scena SVG złożona z mniejszych części. Nauczysz się, jak grupy i wielokrotnie używane metody budowania stron utrzymują większy rysunek łatwy do śledzenia.

**Wykorzystuje:** Source i natywny HTML/SVG. Bez wiązania danych.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Ponownie użyj metod budowania Source do skomponowania sceny.

**Przed tą lekcją:** [e03 · Listy](../01-html_basics/03-lists.md), [e08 · Kształty SVG](01-svg_shapes.md). 

## Przeczytaj stronę

`house`, `tree` i `flower` wypełnij grupę w tym samym SVG. Transformacja przesuwa całą grupę, więc jej współrzędne podrzędne pozostają lokalne.

```python
for x in (115, 330):
    self.house(drawing, x)
# Inside house:
group = drawing.g(transform=f"translate({x} 0)")
```

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i wszelka logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Policz dwa domy, trzy drzewa i trzy kwiaty.
2. Porównaj dwa domy: ich deklaracje potomków są wspólne; różni się tylko translacja grupy.

## Zmień to i sprawdź się

Zmień pozycje domów na `(115, 330, 210)` i przeładuj.

**Odpowiedź:** Zbudowane są trzy domy. Dodany może zachodzić na istniejącą scenę: pętla ponownie wykorzystuje deklaracje, ale nie rozwiązuje automatycznie układu. Spróbuj szerszego viewBox lub celowego przesunięcia.

## Ograniczenia i następny krok

To są zwykłe metody pomocnika Page budujące Source, a nie rejestr przepisów ani interfejs API komponentów. Scena jest statyczna.

Kontynuuj za pomocą [e10 · Karty z ikonami](../04-page_composition/01-cards_with_icons.md). Zobacz też [Dokumentacja autoryzacyjna](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) wyjaśnia pełną umowę.

</details>

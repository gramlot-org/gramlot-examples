# Strona semantyczna

**Spróbuj tego:** Użyj Story i Notes, aby poruszać się między sekcjami. Porównaj header, navigation, main, article i footer ze strukturą w źródle.

Strona z nagłówkiem, nawigacją, zawartością główną i stopką. Dowiesz się, jak HTML przypisuje każdej części rolę i jak linki kierują do sekcji na stronie.

**Zastosowania:** Source i natywny HTML/SVG. Bez wiązania danych.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Zbuduj regiony semantyczne i połącz nawigację z ich identyfikatorami.

**Przed tą lekcją:** [e02 · Tekst i linki](02-text_and_links.md), [e03 · Listy](03-lists.md). 

## Czytaj stronę

Source deklaruje `header`, `nav`: punkt orientacyjny główny, `article`: punkt orientacyjny `aside` i `footer`. `aria_label` Linki Story i Notes kierują do `id="story"` i `id="notes"`.

```python
nav.a("Story", href="#story")
article = main_content.article(id="story", class_="stack")
```

Tutaj `main_content` jest zmienną elementu, odrębną od metody Page `main(root)`.

Python tworzy Source na serwerze; jego odpowiednik JavaScript tworzy go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i jakakolwiek Logic są wykonywane w przeglądarce; łańcuchy Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Aktywuj Notes, a następnie Story. Każdy link kieruje do swojej sekcji w podglądzie.
2. Sprawdź Source: wizualne karty i punkty orientacyjne semantyczne to deklaracje, a nie oddzielny szablon HTML.

## Zmień to i sprawdź się

Dodaj `main_content.article(id="references").h2("References")` i łącze nawigacyjne z `href="#references"`.

**Odpowiedź:** pojawia się trzecie miejsce docelowe; przeglądarka obsługuje skok. Samo dodanie łącza nie tworzyłoby artykułu.

## Ograniczenia i następny krok

Oznaczenie punktów orientacyjnych samo w sobie nie potwierdza dostępności całej aplikacji. Ta lekcja nie ma routera klienta ani bazy danych.

Kontynuuj z [e05 · Tabele](05-tables.md). Patrz też [dokumentacja tworzenia](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) wyjaśnia pełną umowę.

</details>

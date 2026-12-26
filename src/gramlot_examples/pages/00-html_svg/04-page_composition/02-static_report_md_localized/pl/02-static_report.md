# Raport statyczny

**Spróbuj tego:** Czytaj raport od podsumowania do szczegółów. Obserwuj, jak wiersze i sumy stają się tabelami i wykresami — to stałe przykładowe wyniki, nie usługa na żywo.

Raport z podsumowaniem, wykresem i tabelą, wszystko zbudowane z tych samych danych. Dowiesz się, jak ponownie użyć te wartości, aby utworzyć spójne widoki.

**Zastosowania:** Source i natywny HTML/SVG. Bez wiązania danych.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Utrzymuj podsumowanie, wykres i tabelę spójne z jednym zestawem danych.

**Przed tą lekcją:** [e05 · Tabele](../01-html_basics/05-tables.md), [e08 · Kształty SVG](../03-svg/01-svg_shapes.md), [e09 · Kompozycja SVG](../03-svg/02-svg_composition.md). 

## Przeczytaj stronę

`REGIONS` napędza podsumowanie, słupki SVG, legendę i tabelę. Początkowo North = 12, South = 9 i West = 15, razem 36. Każda szerokość słupka to `value * 23`; pozycja etykiety również używa tej wartości. Tytuł SVG to oddzielny tekst dosłowny.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i jakakolwiek logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Sprawdź sumę 36 i liczbę regionów 3.
2. Porównaj najdłuższy słupek z tabelą: West ma 15, więc jego szerokość słupka wynosi 345 jednostek viewBox.

## Zmień to i sprawdź sam

Zmień North z 12 na 14. Zaktualizuj dosłowny tytuł SVG z „North 12“ na „North 14“, a następnie przeładuj.

**Odpowiedź:** suma 38, wciąż trzy regiony, i szerokość słupka North 322. Widoczna tabela/wykres są ponownie obliczane z krotki; dostępny opis wymagał jawnej edycji, ponieważ jest dosłowny.

## Ograniczenia i następny krok

To jest raport statyczny. Nie nazywaj tego usługą danych na żywo i nie pozostawiaj dostępnego opisu zastarzewanego po zmianie jego zestawu danych.

Kontynuuj z [e12 · Kompletna strona](03-complete_page.md). Więcej informacji w [odnośniku autora](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) wyjaśnia pełną umowę.

</details>

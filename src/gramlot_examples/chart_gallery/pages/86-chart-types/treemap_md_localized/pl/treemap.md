# Mapa drzewna

Wyświetl budżet firmy, dział > zespół > pozycja kosztów, jako zagnieżdżone prostokąty.

## Spróbuj

Wybierz rodzica w selektorze. Siatka pokazuje dzieci tego rodzica. Edytuj **Kwotę** pozycji kosztów: jej prostokąt i prostokąt każdego rodzica powyżej zmienia się.

Wyzeruj kwotę: ta pozycja kosztów jest pomijana. Zespół, którego wszystkie pozycje są puste, jest również pominięty.

Wybierz **Engineering** i wpisz kwotę w wierszu zespołu. Obszar wykresu pokazuje błąd z nazwą zespołu: wartość rodzica to suma jego dzieci, więc rodzic nie może nosić miary. Wyzeruj komórkę i wykres powraca.

Kliknij prostokąt, aby przejść do szczegółów. Ścieżka nawigacyjna na dole prowadzi z powrotem w górę.

## Przeczytaj deklaracje

- `rowMode='attributes'` jest wymagany. Każdy węzeł nosi `name` i `amount` jako atrybuty. `rowMode='values'` pokazuje błąd.
- Węzeł, którego wartość to Bag, jest rodzicem, a jego zagnieżdżone węzły są jego dziećmi, na dowolnej głębokości. Każdy inny węzeł jest liściem.
- `measure='amount'` określa jedną miarę. Tylko liście ją noszą. Liść ujemny pokazuje błąd.
- Węzły najwyższego poziomu przyjmują po jednym kolorze, a ich potomkowie go dziedziczą.
- Wykres odczytuje całą zagnieżdżoną Bag. Zmiana na dowolnej głębokości go przerysowuje.
- Tylko silnik ECharts rysuje mapę drzewną.

## Czego się uczy

Hierarchia to jedna zagnieżdżona Bag. Wykres sumuje gałęzie. Siatka edytuje jedną gałąź na raz, więc każda gałąź ma własną siatkę, a selektor pokazuje jedną z nich.

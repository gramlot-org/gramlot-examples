# Punkty i powierzchnie

Porównaj numeryczną siatkę jako powierzchnię, punkty 3D lub linie 3D.

## Spróbuj

Otwórz **Wykres** na pasku narzędzi siatki. Otwórz **Ustawienia wykresu** aby wybrać kompatybilne silniki, typy i miary. Wyszukuj w siatce, gdy wykres zmiennoprzecinkowy pozostaje otwarty: wykres podąża za filtrowanymi wierszami. Wyczyść wyszukiwanie, aby je przywrócić. Zamknij i ponownie otwórz wykres: Twoja konfiguracja jest zachowana.

## Przeczytaj deklaracje

- `datapath="report"` daje tej ramce jej własny zakres stanu. Jego konfiguracja wykresu to `report._chart`.
- `storepath=".rows"` odczytuje wiersze w tym zakresie. `rowMode="values"` mówi, że każdy wiersz jest Bag wartości pól.
- `searchOn=True` i `chart='surface'` tworzą udostępniane kontrolki paska narzędzi. Przykład nie konstruuje pola wyszukiwania ani przycisku wykresu.
- `chart_engine` i `chart_captionField` inicjalizują silnik i kategorię. Kolejne edycje są przechowywane w `._chart`, a nie w oddzielnym obiekcie aplikacji.
- `frame.grid.struct()` a jego kolumny opisują, jak te same dane pojawiają się w siatce. Deklaracje numeryczne `dtype` zapewniają wpisaną wyświetlację siatki i wyszukiwanie.
- Sąsiedni TYTX zawiera mały zestaw danych i początkowy wybór miary. Nie jest potrzebna baza danych ani niestandardowy RPC.

## Co to uczy

X i Y to współrzędne numeryczne na pełnej małej siatce; Wysokość to dostarczona wartość Z. Porównaj Surface, Scatter 3D i Line 3D z Plotly lub ECharts. Surface pokazuje dostarczone próbki, a nie agregację biznesową.

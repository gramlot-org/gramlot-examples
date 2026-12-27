# Linie i obszary

Porównuj dostarczone próbki numeryczne jako linie lub obszary; spróbuj uPlot dla linii.

## Spróbuj

Otwórz **Wykres** na pasku narzędzi siatki. Otwórz **Ustawienia wykresu** aby wybrać kompatybilne silniki, typy i miary. Wyszukuj w siatce, gdy wykres pływający pozostaje otwarty: wykres śledzi przefiltrowane wiersze. Wyczyść wyszukiwanie, aby je przywrócić. Zamknij i ponownie otwórz wykres: konfiguracja zostanie zachowana.

## Przeczytaj deklaracje

- `datapath="report"` nadaje tej ramce jej własny zakres stanu. Jego konfiguracja wykresu to `report._chart`.
- `storepath=".rows"` odczytuje wiersze w tym zakresie. `rowMode="values"` mówi, że każdy wiersz to Bag wartości pól.
- `searchOn=True` i `chart='line'` tworzą udostępniane kontrolki paska narzędzi. Przykład nie konstruuje pola wyszukiwania ani przycisku wykresu.
- `chart_engine` i `chart_captionField` inicjalizują silnik i kategorię. Kolejne edycje są przechowywane w `._chart`, a nie w oddzielnym obiekcie aplikacji.
- `frame.grid.struct()` a jego kolumny opisują, jak te same dane pojawiają się w siatce. Deklaracje numeryczne `dtype` zapewniają wpisane wyświetlanie i wyszukiwanie w siatce.
- Sąsiadujący TYTX zawiera mały zestaw danych i początkowy wybór miary. Nie jest potrzebna baza danych ani niestandardowy RPC.

## Co to uczy

Użyj pozycji próbek numerycznych na osi X. Porównaj linie i obszary w ECharts lub Plotly; uPlot akceptuje tylko linie. Linia łączy dostarczone próbki: wykres nie wymyśla brakujących pomiarów.

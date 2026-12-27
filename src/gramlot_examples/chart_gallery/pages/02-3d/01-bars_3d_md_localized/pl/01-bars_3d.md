# Słupki 3D

Porównaj przychody według regionu i kwartału, używając dwóch wymiarów kategorycznych.

## Spróbuj

Otwórz **Wykres** na pasku narzędzi siatki. Otwórz **Ustawienia wykresu** aby wybrać zgodne silniki, typy i miary. Wyszukuj w siatce, gdy wykres zmiennoprzecinkowy pozostaje otwarty: wykres śledzi przefiltrowane wiersze. Wyczyść wyszukiwanie, aby je przywrócić. Zamknij i ponownie otwórz wykres: konfiguracja jest zachowywana.

## Przeczytaj deklaracje

- `datapath="report"` daje tej ramce jej własny zakres stanu. Jego konfiguracja wykresu to `report._chart`.
- `storepath=".rows"` odczytuje wiersze w tym zakresie. `rowMode="values"` mówi, że każdy wiersz to Bag wartości pól.
- `searchOn=True` i `chart='bar3D'` tworzą udostępnione kontrolki paska narzędzi. Przykład nie konstruuje pola wyszukiwania ani przycisku wykresu.
- `chart_engine` i `chart_captionField` inicjalizują silnik i kategorię. Kolejne edycje są przechowywane w `._chart`, a nie w oddzielnym obiekcie aplikacji.
- `frame.grid.struct()` a jego kolumny opisują, jak te same dane pojawiają się w siatce. Deklaracje liczbowe `dtype` zapewniają wpisane wyświetlanie i wyszukiwanie w siatce.
- Sąsiedni TYTX zawiera mały zestaw danych i początkowy wybór miary. Nie jest potrzebna baza danych ani niestandardowy RPC.

## Czego to uczy

Region i Kwartał to dwa wymiary kategoryczne; Przychód to wysokość. `chart_secondCaptionField` dostarcza drugi wymiar. Ten typ jest implementowany za pomocą ECharts GL; dostosowane słupki siatki Plotly są poza obsługiwanym zakresem.

# Wykres kołowy i pierścieniowy

Wyświetl cztery przygotowane sumy regionalne jako części całości.

## Spróbuj

Otwórz **Wykres** na pasku narzędzi siatki. Otwórz **Ustawienia wykresu** aby wybrać kompatybilne silniki, typy i miary. Szukaj w siatce, gdy otwarty wykres unosi się: wykres śledzi przefiltrowane wiersze. Wyczyść wyszukiwanie, aby je przywrócić. Zamknij i ponownie otwórz wykres: Twoja konfiguracja jest zachowana.

## Przeczytaj deklaracje

- `datapath="report"` nadaje tej ramce jej własny zakres stanu. Jego konfiguracja wykresu to `report._chart`.
- `storepath=".rows"` odczytuje wiersze w tym zakresie. `rowMode="values"` mówi, że każdy wiersz to Bag wartości pól.
- `searchOn=True` i `chart='pie'` tworzą udostępniane kontrolki paska narzędzi. Przykład nie konstruuje pola wyszukiwania ani przycisku wykresu.
- `chart_engine` i `chart_captionField` inicjalizują silnik i kategorię. Kolejne edycje są przechowywane w `._chart`, a nie w oddzielnym obiekcie aplikacji.
- `frame.grid.struct()` a jego kolumny opisują, jak te same dane pojawiają się w siatce. Numeryczne `dtype` deklaracje zapewniają wpisane wyświetlanie i wyszukiwanie w siatce.
- Sąsiedni TYTX zawiera mały zestaw danych i wybór miary początkowej. Baza danych lub niestandardowy RPC nie są potrzebne.

## Co to uczy

Każdy wiersz to jedna przygotowana część całości. Porównaj Pie i Donut za pomocą ECharts lub Plotly; Vega oferuje Pie. Filtrowanie zmienia, które części są wyświetlane, a nie oryginalne wiersze.

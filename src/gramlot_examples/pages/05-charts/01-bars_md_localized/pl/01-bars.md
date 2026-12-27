# Wykresy i dane na żywo

Zmień przychód North, otwórz Chart i obserwuj te same dane w siatce i na wykresie.

## Spróbuj

Otwórz **Chart** na pasku narzędzi siatki. Otwórz **Ustawienia wykresu** aby wybrać kompatybilne silniki, typy i miary. Wyszukuj w siatce, gdy wykres zmiennoprzecinkowy pozostaje otwarty: wykres podąża za filtrowanymi wierszami. Wyczyść wyszukiwanie, aby je przywrócić. Zamknij i ponownie otwórz wykres: Twoja konfiguracja jest zachowana.

## Przeczytaj deklaracje

- `datapath="report"` daje tej ramce jej własny zakres stanu. Jego konfiguracja wykresu to `report._chart`.
- `storepath=".rows"` odczytuje wiersze w tym zakresie. `rowMode="values"` mówi, że każdy wiersz to Bag wartości pól.
- `searchOn=True` i `chart='bar'` tworzą udostępniane kontrolki paska narzędzi. Przykład nie konstruuje pola wyszukiwania ani przycisku wykresu.
- `chart_engine` i `chart_captionField` inicjalizują silnik i kategorię. Kolejne zmiany są przechowywane w `._chart`, a nie w osobnym obiekcie aplikacji.
- `frame.grid.struct()` a jego kolumny opisują, jak te same dane pojawiają się w siatce. Numeryczne `dtype` deklaracje zapewniają wpisaną siatkę i wyszukiwanie.
- Sąsiedni TYTX zawiera mały zestaw danych i wybór miary początkowej. Nie jest potrzebna baza danych ani niestandardowy RPC.

## Obserwuj reaktywność

Zmień **przychód North** przed lub po otwarciu Chart. Dane wejściowe piszą bezpośrednio do `report.rows.north.revenue`; wykres aktualizuje się bez wywołania redraw. Użyj Inspector, aby zmienić tę samą wartość Data lub `report._chart.chartType`: obie ścieżki używają tych samych subskrypcji.

## Czego to uczy

Wykresy słupkowe porównują przygotowane wartości kategorii. Zmień wybrane miary lub wybierz wykresy poziome/ułożone w udostępnionych ustawieniach. Vega obsługuje wykresy podstawowe; nieobsługiwane opcje nie są proponowane.

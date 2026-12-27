# Punkty rozrzutu

Porównuj obserwacje numeryczne bez grupowania ani dopasowywania modelu.

## Spróbuj

Otwórz **Wykres** na pasku narzędzi siatki. Otwórz **Ustawienia wykresu** aby wybrać kompatybilne silniki, typy i miary. Wyszukuj w siatce, gdy wykres zmiennoprzecinkowy pozostaje otwarty: wykres podąża za filtrowanymi wierszami. Wyczyść wyszukiwanie, aby je przywrócić. Zamknij i ponownie otwórz wykres: konfiguracja jest zachowana.

## Przeczytaj deklaracje

- `datapath="report"` daje tej ramce jej własny zakres stanu. Konfiguracja wykresu to `report._chart`.
- `storepath=".rows"` odczytuje wiersze w tym zakresie. `rowMode="values"` mówi, że każdy wiersz to Bag wartości pól.
- `searchOn=True` i `chart='scatter'` tworzą udostępnione kontrolki paska narzędzi. Przykład nie konstruuje pola wyszukiwania ani przycisku wykresu.
- `chart_engine` i `chart_captionField` inicjują silnik i kategorię. Kolejne edycje są przechowywane w `._chart`nie w osobnym obiekcie aplikacji.
- `frame.grid.struct()` a jego kolumny opisują, jak te same dane pojawiają się w siatce. Numeryczne `dtype` deklaracje zapewniają wpisane wyświetlanie i wyszukiwanie w siatce.
- Sąsiadujący TYTX zawiera mały zbiór danych i początkowy wybór miary. Nie jest potrzebna baza danych ani dedykowany RPC.

## Co to uczy

Każdy wiersz to jedna obserwowana para. X jest numeryczne; wybrana miara to Y. Punkty pokazują związek, nie dopasowany model ani wnioskowaną relację przyczynową.

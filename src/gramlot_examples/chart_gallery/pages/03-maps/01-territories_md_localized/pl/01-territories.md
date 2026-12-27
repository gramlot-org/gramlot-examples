# Terytoria

Dopasuj wiersze do małej fikcyjnej mapy GeoJSON i zmień wyświetlane wartości.

## Spróbuj

Otwórz **Wykres** na pasku narzędzi siatki. Otwórz **Ustawienia wykresu** aby wybrać zgodne silniki, typy i miary. Wyszukuj w siatce, gdy wykres pływający pozostaje otwarty: wykres podąża za filtrowanymi wierszami. Wyczyść wyszukiwanie, aby je przywrócić. Zamknij i otwórz ponownie wykres: Twoja konfiguracja jest zachowana.

## Przeczytaj deklaracje

- `datapath="report"` przydziela tej ramce własny zakres stanu. Jej konfiguracja wykresu to `report._chart`.
- `storepath=".rows"` odczytuje wiersze w tym zakresie. `rowMode="values"` mówi, że każdy wiersz to Bag wartości pól.
- `searchOn=True` i `chart='map'` tworzą współdzielone kontrolki paska narzędzi. Przykład nie konstruuje pola wyszukiwania ani przycisku wykresu.
- `chart_engine` i `chart_captionField` inicjują silnik i kategorię. Kolejne edycje są przechowywane w `._chart`, a nie w osobnym obiekcie aplikacji.
- `frame.grid.struct()` a jej kolumny opisują, jak te same dane pojawiają się w siatce. Numeryczne `dtype` deklaracje zapewniają wpisane wyświetlanie siatki i wyszukiwanie.
- Sąsiedni TYTX zawiera mały zestaw danych i wybór miary początkowej. Nie jest potrzebna baza danych ani niestandardowy RPC.

## Co to uczy

To jest fikcyjna mapa trzech terytoriów. Tekst JSON znajduje się w Data; `dataFormula` parsuje go do istniejącego pola konfiguracji GeoJSON. Każdy region wiersza musi pasować do jednego `properties.name`. `chart_mapValueField` wybiera miarę. Spróbuj map 2D w ECharts lub Plotly; ECharts oferuje również geograficzną 3D. Nie jest wymagana usługa granic ani pobieranie sieciowe.

# Wykresy

> **Co się nauczysz** — Podłącz jeden magazyn danych do siatek i wykresów, zmień konfigurację przez wiązania, porównaj silniki i animuj sygnały oraz migawki.

Wykres ma **dwa wejścia w magazynie danych**: wiersze do wyświetlenia i konfigurację opisującą sposób ich wyświetlania. Oba są Bags. Zmiana każdego wejścia aktualizuje wykres poprzez reaktywne wiązania Gramlot: edytuj wartość, zmień miarę lub oś, filtruj siatkę lub zamień wiersze otrzymane z serwera. Akcje aplikacji nie muszą wywoływać metody redraw.

`frameGrid` używa `storepath` dla wierszy i własnego `datapath` dla stanu interfejsu. `chart=True` dodaje ikonę wykresu do istniejącego paska narzędzi. `chart="bar"` również wybiera typ początkowy. `chart_*` dostarcza konfigurację początkową; aktywna konfiguracja znajduje się w `._chart` poniżej ścieżki danych ramki. Istniejąca konfiguracja jest zachowywana po zamknięciu i ponownym otwarciu okna. Każdy frameGrid potrzebuje odrębnej ścieżki danych, nawet jeśli kilka ramek współdzieli ten sam magazyn wierszy.

`searchOn=True` dodaje wyszukiwanie do tego samego paska narzędzi. Wykres podąża za przefiltrowanym widokiem tej siatki. Wyszukiwanie nie usuwa wierszy z oryginalnego Bag. Otwórz Inspector, aby porównać wiersze, `._chart` i Source podczas testowania przykładów.

## Wybierz trasę

- **Słupki i trendy:** jeden magazyn danych za siatką i wykresem, w tym sprzedaż australijska.
- **Czas:** przejdź przez przygotowane migawki sprzedaży miesięcznej.

## Galeria wykresów

Wykresy kołowe i pierścieniowe, punkty rozrzutu, słupki 3D i powierzchnie, mapy i typy wykresów (mierniki, lejek, radar, współrzędne równoległe, mapa ciepła, sankey, świecznik, boxplot, mapa drzewa i sunburst) znajdują się w
[galerii wykresów](/chart_gallery/). Galeria wykresów odsyła z powrotem do tej galerii.

## Silniki

| Silnik | Zaimplementowane użycie w Gramlot | Spróbuj tutaj |
| --- | --- | --- |
| ECharts | Wykresy 2D, widoki kartezjańskie 3D i geograficzne; 3D ładuje ECharts GL | Słupki i trendy; akcje, słupki 3D i mapy w galerii wykresów |
| Plotly | Natywne wykresy 2D, powierzchnie/linie rozrzutu 3D i mapy 2D | Porównania silników; dane 3D w galerii wykresów |
| Vega | Wykresy słupkowe, liniowe i kołowe | Zmień silnik w prostym wykresie |
| uPlot | Linie z polem X numerycznym lub datą | Trendy z numerycznymi pozycjami próbek |

Są to zaimplementowane możliwości adaptera, nie każda funkcja oferowana przez biblioteki zewnętrzne. Silniki ładują się przy użyciu. Ustawienia współdzielone pokazują kompatybilne wybory; nieobsługiwana konfiguracja zewnętrzna jest zgłaszana zamiast być dyskretnie konwertowana. 3D wymaga obsługi WebGL w przeglądarce.

## Przeczytaj kod

Python i JavaScript deklarują ten sam interfejs. Początkowe przykładowe wiersze i opcjonalna konfiguracja znajdują się w sąsiednim `_data.tytx` pliku, aby wygenerowane dane nie zaciemniały lekcji. Otwórz **Objaśnienie** dla roli każdej deklaracji. Pomiary są przygotowywane upstream: renderer nie oblicza dla ciebie sum biznesowych ani nie grupuje rekordów. Wszystkie te przykłady działają bez bazy danych.


## Kontynuuj z oryginalnymi raportami na żywo

Skonfigurowana galeria serwerów również udostępnia **Wykresy · Raporty na żywo**: Australijskie sprzedaże, codzienne/miesięczne migawki, drilldown stan-do-przedmieścia, strumień sinusoidy toczący się i oba reprezentacje wiersza Bag. Używają one oryginalnych dostawców i przykładów; wymagania dotyczące bazy danych i geografii są udokumentowane w tej sekcji.

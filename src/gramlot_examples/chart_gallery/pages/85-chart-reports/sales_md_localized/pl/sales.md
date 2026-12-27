# Sprzedaż w Australii

> **Co się nauczysz** — Porównaj aktualną roczną sprzedaż w siatce, mapie i wykresie słupkowym.

Host dostarcza `SalesCharts` oraz geometrię australijskich stanów. `load_report` deleguje do tego istniejącego dostawcy; jego roczne zapytanie oblicza sumy i porównania na serwerze. Przeszukaj siatkę, aby filtrować oba wykresy. Wybierz rok, a następnie kliknij Przeładuj. Pusty rok zachowuje konfigurację; niepowodzenie porównania zachowuje ostatni udany raport. Załadowany okres należy do zwróconych danych, a nie tylko do selektora.

`ChartReportPage` jest współdzielona przez tę stronę i dwa przykłady reprezentacji wiersza. Jej implementacja znajduje się w `gramlot_examples/base/chart_report.py`; to ponowne użycie jest zamierzone.

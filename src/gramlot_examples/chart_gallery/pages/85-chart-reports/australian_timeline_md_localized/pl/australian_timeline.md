# Sprzedaż w czasie

> **Co się dowiesz** — Odtwarzaj dzienne lub miesięczne sprzedaże przygotowane przez serwer.

Wybierz dane dzienne lub miesięczne, aby uruchomić oryginalną agregację bazy danych. Zwrócone wiersze zawierają okres, terytorium, przychód, liczbę faktur, jednostki i klientów. Użyj kontrolek czasowych w ustawieniach wykresu, aby odtwarzać przygotowane migawki.

Przychód i liczby mogą używać oddzielnych osi. Liczby klientów są odrębne w ramach każdego okresu i terytorium i nie powinny być dodawane między okresami. `load_sales` deleguje istniejącemu dostawcy; wykres nie oblicza tych sum. Zmiana przygotowanego ziarna aktualizuje krok czasowy wykresu.

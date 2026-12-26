# Wykresy i czas

`chartPane` buduje udostępniony wykres i jego ustawienia. `storepath` identyfikuje oryginalne wiersze Bag; `configpath` identyfikuje jego Bag konfiguracji. Oba znajdują się w Data. Sąsiadujący TYTX dostarcza przygotowane sprzedaż miesięczną i konfigurację początkową, więc strona zawiera tylko deklarację komponentu. Baza danych nie jest wymagana.

Otwórz **Ustawienia wykresu** aby zmienić engine, typ wykresu, kategorię, wybrane miary, kolory i osie. Oferowane są tylko typy zaimplementowane przez ten engine. Zewnętrzne silniki ładują się po wybraniu. Konfiguracja i wiersze nie są kopiowane do implementacji wykresu należącej do aplikacji.

Kategoria początkowa to Region, a miarą jest Revenue. W animacji czasowej wybierz Month i użyj Play, Pause, Previous, Next lub suwaka. Wiersze są już przygotowane według miesięcy: wykres nie oblicza agregacji biznesowych. Osie zachowują stabilne zakresy podczas odtwarzania. Off pokazuje pełny wybór.

Porównaj ECharts, Plotly i Vega. Dla uPlot wybierz Lines i Rank jako kategorię: uPlot wymaga numerycznej osi X. Nieobsługiwana konfiguracja pozostaje widoczna z objaśniającym błędem; nie jest konwertowana w trybie dyskretnym.

Wykres zachowuje swoją konfigurację po zmianie Data Bag. Ten przykład uczy konfiguracji wykresu i odtwarzania czasowego; przygotowanie danych geograficznych i zapytania bazy danych należą do ich oddzielnych przykładów hosta.

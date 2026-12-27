# Wielu klientów

Wybierz stan, a następnie otwórz **Klientów** i zaznacz kilka wpisów. Okno dialogowe pozostaje otwarte, a akapit pokazuje ich klucze oddzielone przecinkami. Escape zamyka okno dialogowe.

`dbSelect` wybiera jeden stan. `checkBoxText` żąda **wszystkich** klientów spełniających
`condition`przekazując bieżący stan przez `condition_state`. To jest przykład Asqueel: warunki SQL to możliwość Asqueel. Serwer stosuje reguły dostępu do bazy danych.

Pełna lista jest odpowiednia dla ograniczonych zestawów wyboru, a nie przeglądania dużej nieograniczonej tabeli. Ta kontrolka nie ma zdalnego wyszukiwania ani podziału na strony.

Zmiana stanu powoduje przeładowanie opcji. Istniejące wybrane kody są zachowywane; te nieobecne w nowych opcjach pojawiają się jako kody w podsumowaniu. Wyraźnie wyczyść zaznaczenie, jeśli aplikacja wymaga wyczyszczenia przy zmianie stanu.

`value` zawiera klucze, podczas gdy jego `_dv_displayedValue` atrybut zawiera podpisy obecnie dostępne. To jest ta sama umowa wartości jak lokalna grupa pól wyboru. Aby zamiast skonfigurowanej usługi bazy danych użyć punktu końcowego aplikacji, zastosuj
`method`: zwróć `{rows, identifier, caption}` dla pełnej listy dozwolonych.

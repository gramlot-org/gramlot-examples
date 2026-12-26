<a id="ge-db-grid-cached-01"></a>
# Asqueel tylko · buforowane wiersze faktur

Siatka odczytuje wiersze faktur połączone z klientami, fakturami i produktami z lokalnej kopii bazy XL. Wybierz do 500 000 wierszy; fixture zawiera 410 429.

Do progu pokazanego w siatce, zaznaczenie ładuje się w pełni. Powyżej niego Asqueel materializuje ponumerowaną migawkę w swoim schemacie cache. Przeglądarka zwykle przechowuje tylko 200 wierszy. Żądanie przewinięcia otwiera kolejne okno; odpowiedzi zastępują małą Bag. Nagłówki i numery wierszy opisują sumę serwera.

Kliknij nagłówek kolumny, aby posortować; kliknij ponownie, aby odwrócić. Shift-klik na inny nagłówek dodaje kryterium. Strzałki i numery pokazują kierunek i priorytet. Wyszukiwanie wymaga, aby wszystkie słowa występowały w kolumnach tekstowych; działa na serwerze i różni się od wpisanego wyszukiwania numerycznego/daty. Oba resetują przewinięcie do początku.

Czasy pokazują liczbę, materializację, pierwsze okno gotowe, odczyt okna serwera, przewinięcie do gotowości, wyszukiwanie serwera, wyszukiwanie do gotowości i sortowanie serwera. Klient gotowy wyklucza renderowanie; całkowite wyszukiwanie obejmuje opóźnienie 200 ms. Opóźnienie pierwszego okna nie jest czasem pełnego transferu zaznaczenia. Lekcja JSONL pozostaje dostępna dla kompletnych zaznaczonych rezydentów.

Cache jest na stronę i oczyszczany podczas zamknięcia; Reload odbudowuje migawkę. Nagłe wyjście serwera wymaga jawnego czyszczenia cache. Wysokości niezaładowanych wierszy są szacowane. Eksperyment ten wyłącza zmianę rozmiaru/kolejności wierszy ręcznych i nie ma edycji.

## Zbadaj to samo zaznaczenie przez grupę

Wybierz 1000 wierszy i otwórz **Widok pogrupowany** po lewej stronie. Wybierz stan, aby wyświetlić jego linie faktury. Zamknij panel, aby wyczyścić filtr gałęzi. Wybierz **Płaskie**, przeciągnij nagłówek daty z głównej siatki na pogrupowaną siatkę i wybierz rok i miesiąc. Przeciągnij liczbową kwotę i wybierz **Suma**.
Przenieś miesiąc przed stan, przełącz na **Hierarchiczny** i rozwiń miesiąc. Użyj menu ustawień pogrupowanej siatki, aby zapisać plan w tej przeglądarce. Małe zaznaczenia poniżej progu cache pokazują tylko podsumowanie.

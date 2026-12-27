# Zagnieżdżone obramowania i projekty układów

**Spróbuj tego:** Zmień rozmiar zewnętrznego regionu, a następnie regionu wewnątrz edytora. Każdy borderContainer zarządza swoim układem niezależnie.

Cała aplikacja i jeden z jej edytorów rzadko potrzebują tego samego układu. Aplikacja może potrzebować nawigacji i nagłówka; edytor może potrzebować własnych narzędzi i wyjścia. Możesz przyznać każdemu z nich własny **borderContainer**, umieszczając kontener edytora w centrum kontenera aplikacji.

Pomyśl o tym jako o pokojach w domu: zmiana aranżacji jednego pokoju nie wymaga przebudowy domu.

## Spróbuj

Znajdź pola klienta i notatek i wpisz coś, co rozpoznasz. Teraz zmień **Wygląd zewnętrzny** z Nagłówka na Pasek boczny. Spójrz na narożniki: Nagłówek daje nagłówkowi pełną szerokość, podczas gdy Pasek boczny pozwala regionowi bocznym rozciągać się na wysokość. Twój tekst pozostaje w edytorze.

Następnie przeciągnij separator nad wewnętrznym obszarem wyjściowym. Zmienia się tylko ten wewnętrzny układ. Zewnętrzny nagłówek i nawigacja nadal należą do kontenera zewnętrznego.

Zamknij **Stronę** używając jego małego uchwytu, a następnie otwórz go ponownie. Ta konkretna szuflada ma stałą szerokość: możesz ją otwierać i zamykać, ale nie jest rozmienialna. Szuflada i rozdzielacz to dwie niezależne opcje.

## Jak pasują do siebie elementy

Każdy kontener rozmieszcza swoje bezpośrednie elementy podrzędne. Element podrzędny może być zwykłym contentPane zawierającym pola albo innym borderContainer zawierającym więcej regionów. Wewnętrzny kontener musi wiedzieć tylko o swoich własnych elementach podrzędnych.

Selektor projektowania zapisuje współdzieloną wartość Data. Kontener zewnętrzny odczytuje tę wartość przez **powiązanie**, połączenie, które aktualizuje atrybut, gdy zmieni się jego Data. Zmiana projektu zmienia układ istniejącego ekranu; nie tworzy nowego formularza klienta.

## Kiedy jest to przydatne

Użyj zagnieżdżenia, gdy sekcja potrzebuje własnych reguł układu. Unikaj dodawania innego kontenera tylko po to, aby dodać odstęp: dopełnienie jest wystarczające. Następna lekcja łączy zagnieżdżone układy z zaokrąglonymi krawędziami i wyskakującymi oknami.

**Przykładowe dane:** `02-nested_data.tytx` dostarcza inicjalny Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan UI; powiązania obsługują późniejsze edycje.

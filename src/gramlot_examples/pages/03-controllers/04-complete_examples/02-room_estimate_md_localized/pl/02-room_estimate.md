# Oblicz szacunkową cenę pokoju

**Spróbuj tego:** Zmień pokój, liczbę gości i nocy. Obserwuj stawkę, subtotal, zniżkę, łączną kwotę i zadatek; Przygotuj podsumowanie tworzy migawkę po kliknięciu.

Wybierz Classic lub Superior, 1–4 gości i 1–30 nocy. Dwaj goście są już wliczeni; każdy dodatkowy gość kosztuje €25 za noc. Orientacyjne stawki to €90 i €140.

Siedem jawnych deklaracji dataFormula tworzy łańcuch:

1. Wybór pokoju określa podstawową stawkę pokoju.
2. Liczba gości określa dopłatę za dodatkowych gości.
3. Stawka + dopłata daje cenę za noc.
4. Cena za noc × liczba nocy daje subtotal pobytu.
5. Siedem lub więcej nocy daje zniżkę w wysokości 10% subtotalu.
6. Subtotal − zniżka daje łączną kwotę.
7. 30% łącznej kwoty, zaokrąglone do całych euro, daje zadatek.

Dla Superior, trzech gości i siedmiu nocy cena za noc to €165, subtotal €1,155, zniżka €115,50, łączna kwota €1,039,50 i zadatek €312. Sześć nocy eliminuje zniżkę: łączna kwota €990 i zadatek €297.

Reguły wymagane, minimalne i maksymalne utrzymują odrzucone projekty poza zaakceptowanymi danymi. Spróbuj pięciu gości lub 31 nocy: projekt pozostaje widoczny, a obliczenia zachowują poprzednio zaakceptowane wartości. Popraw pole, aby wznowić aktualizacje.

Przygotuj podsumowanie odczytuje bieżącą łączną kwotę przy użyciu `=.total` i przechowuje migawkę. Wejścia formuły używają `^` i reagują na zmiany; podsumowanie zmienia się tylko po kliknięciu. Ten przykład nie rezerwuje pokojów ani nie przetwarza płatności.

Strona Python przechowuje pola, łańcuch obliczeń i akcję tworzenia migawki razem. Sparowane ustawienia CSS i obsługi z włączoną kolekcją są oddzielne. Krótkie wyrażenia przeglądarki są widoczne w deklaracjach Python.

Spróbuj trzech niezależnych edycji, zaczynając od Classic / dwaj goście / trzy noce:

- Goście `validate_max=4` → `6`: pięciu gości daje łączną kwotę €495 i zadatek €149.
- Zniżka `nights >= 7` → `nights >= 5`: pięć nocy daje łączną kwotę €405 i zadatek €122.
- Dopłata `* 25` → `* 15`: trzej goście dają łączną kwotę €315 i zadatek €95.

Pobierane kopie zmieniają jedną regułę każda; tekst objaśniający jest aktualizowany tam, gdzie powtarza tę regułę. Przywróć bazową wersję przed każdą niezależną edycją.

Kwalifikacja przeglądarki Python w Chromium i WebKit obejmuje wybór, wszystkie siedem wyników, granicę siedmiu/sześciu nocy, nieprawidłowe/puste projekty, korektę, migawki kliknięć, trzy edytowane kopie i przepełnienie mobilne. JavaScript jest testowany osobno; nie jest substytutem dla sprawdzań przeglądarki Python.

## Inspect, edit Python, reload

Otwórz inspektor galerii, wybierz Data → estimate i śledź subtotal, discount, total i deposit podczas zmiany liczby nocy. W przypadku Classic / dwóch gości / pięciu nocy pierwotna reguła daje 450 / 0 / 450 / 135. Zmień `nights >= 7` na `nights >= 5` w Python, zapisz, pozwól serwerowi deweloperskiemu się przeładować, następnie przeładuj stronę i ponownie wprowadź pięć nocy. Nowe wyniki to 450 / 45 / 405 / 122. Inspector śledzi Data; nie wykonuje formuły edytowanej na żywo w Source. Istniejąca umowa aktywacji pozostaje niezmieniona.

**Sample data:** `02-room_estimate_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan UI; bindingi obsługują późniejsze edycje.

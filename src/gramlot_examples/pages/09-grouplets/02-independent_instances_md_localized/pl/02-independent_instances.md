# Niezależne edytory adresów

Edytuj adres dostawy zamówienia, podczas gdy jego adres rozliczeniowy pozostaje niezmieniony.

## Dlaczego tutaj używać grouplet?

Jedna metoda @source address_fields tworzy dwa kompletne edytory pod osobnymi ścieżkami order.billing i order.shipping. Podglądy tras reagują na zmiany w Data bez dodatkowych wywołań RPC.

W tym przykładzie można edytować wszystkie pola i na bieżąco obserwować podgląd. Mechanizmy Source i Data zachowują typy wartości przy wprowadzaniu i aktualizacji danych. Na karcie z kodem widać każdą potrzebną metodę `@source` w Pythonie. Strona w JavaScript działa tak samo.

## Spróbuj

Edytuj adres dostawy zamówienia, podczas gdy jego adres rozliczeniowy pozostaje niezmieniony. Edytuj kilka pól i porównaj podgląd. Pola tekstowe aktualizują się podczas wpisywania. Otwórz Inspector, aby zobaczyć odrębne ścieżki Data. Przeładowanie strony przeglądarki resetuje przykład; w tej lekcji nie ma zapisywania w bazie danych.

## Odniesienie do starszej wersji

GenroPy `test_grouplets/01_grouplet_basics.py` pokazuje pełne edytory adresów i kontaktów, jawne ścieżki wartości oraz równoczesne użycie kilku komponentów grouplet. Przykład zagnieżdżony wykorzystuje również zasady kompozycji i ścieżek względnych z `08_grouplet_edge_cases.py` oraz
`resources/grouplets/examples/recursive_grouplet.py`. W tych przykładach użyto jawnie zadeklarowanych metod `@source` w Gramlot. Nie oznacza to, że przeniesiono dawny mechanizm ładowania zasobów lub rekurencyjne karty ładowane na żądanie.

## Granica

Komponenty grouplet pozwalają łączyć edytowalne sekcje. Same nie zapewniają zapisu ani anulowania zmian w formularzu, trwałego zapisu w bazie danych, kreatora ani siatki. Panele wykorzystują zwykły układ i CSS. Nie implementują GroupletCard ani GroupletForm.

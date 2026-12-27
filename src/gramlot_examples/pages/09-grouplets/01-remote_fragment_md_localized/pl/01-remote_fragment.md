# Szczegóły klienta

Zmień typ klienta, edytuj szczegóły kontaktu i wróć do poprzedniego typu: jego szkic pozostaje dostępny.

## Dlaczego tu używać grouplet?

Parametr zdalny wybiera pola klienta. Wspólne dane kontaktowe pozostają udostępniane w podglądzie na żywo; przełączanie fragmentu nie odrzuca szkicu.

To edytowalny scenariusz biznesowy z kompletnymi polami i podglądem na żywo. Te same typizowane mechanizmy Source/Data obsługują wszystkie dane wejściowe i aktualizacje. Każda wymagana metoda `@source` Python jest widoczna w Code; strona JavaScript jest równoważna.

## Wypróbuj

Zmień typ klienta, edytuj szczegóły kontaktu i wróć do poprzedniego typu: jego szkic pozostaje dostępny. Edytuj kilka pól i porównaj podgląd. Pola tekstowe aktualizują się podczas pisania. Otwórz Inspector, aby zobaczyć odrębne ścieżki Data. Przeładowanie strony przeglądarki resetuje przykład; w tej lekcji nie ma zapisywania w bazie danych.

## Odwołanie do starszej wersji

GenroPy `test_grouplets/01_grouplet_basics.py` demonstruje pełne edytory adresów i kontaktów, jawne ścieżki wartości i jednoczesne grouplets. Zagnieżdżony przypadek również używa lekcji composition/relative-scope z `08_grouplet_edge_cases.py` i
`resources/grouplets/examples/recursive_grouplet.py`. W tych przykładach użyto jawnie zadeklarowanych metod `@source` w Gramlot. Nie oznacza to, że przeniesiono dawny mechanizm ładowania zasobów lub rekurencyjne karty ładowane na żądanie.

## Granica

Grouplets komponują edytowalne sekcje. Nie dostarczają same w sobie zapisu/anulowania formularza, trwałości bazy danych, kreatora ani siatki. Panele tutaj to zwykły układ i CSS, a nie implementacje GroupletCard lub GroupletForm.

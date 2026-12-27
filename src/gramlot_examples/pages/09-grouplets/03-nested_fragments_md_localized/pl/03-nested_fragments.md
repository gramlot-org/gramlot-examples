# Zagnieżdżone grupki

Edytuj dane kontaktowe witryny, adres i notatki dostępu, następnie przeładuj sekcję złożoną bez utraty szkicu.

## Dlaczego tu używać grupki?

Zewnętrzne @source site_profile komponuje contact_fields i address_fields na ścieżkach względnych. Przeładowanie rekonstruuje te fragmenty przy zachowaniu edytowalnych danych.

To edytowalny scenariusz biznesowy z kompletnymi polami i podglądem na żywo. Te same typizowane mechanizmy Source/Data obsługują wszystkie dane wejściowe i aktualizacje. Każda wymagana metoda Python `@source` jest widoczna w kodzie; strona JavaScript jest równoważna.

## Spróbuj

Edytuj dane kontaktowe witryny, adres i notatki dostępu, następnie przeładuj sekcję złożoną bez utraty szkicu. Edytuj kilka pól i porównaj podgląd. Pola tekstowe aktualizują się podczas pisania. Otwórz Inspektora, aby zobaczyć różne ścieżki danych. Przeładowanie strony przeglądarki resetuje próbkę; w tej lekcji nie ma zapisania w bazie danych.

## Dokumentacja starszej wersji

GenroPy `test_grouplets/01_grouplet_basics.py` demonstruje pełne edytory adresów i kontaktów, jawne ścieżki wartości i jednoczesne grupki. Przypadek zagnieżdżony również wykorzystuje lekcję dotyczącą kompozycji/zakresu względnego z `08_grouplet_edge_cases.py` i
`resources/grouplets/examples/recursive_grouplet.py`. W tych przykładach użyto jawnie zadeklarowanych metod `@source` w Gramlot. Nie oznacza to, że przeniesiono dawny mechanizm ładowania zasobów lub rekurencyjne karty ładowane na żądanie.

## Granica

Grupki komponują edytowalne sekcje. Sami w sobie nie dostarczają zapisywania/anulowania formularza, trwałości bazy danych, kreatora ani siatki. Panele tutaj to zwykły układ i CSS, nie implementacje GroupletCard ani GroupletForm.

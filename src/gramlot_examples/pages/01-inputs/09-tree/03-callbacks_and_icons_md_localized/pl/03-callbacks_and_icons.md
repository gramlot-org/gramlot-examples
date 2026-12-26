# Ikony drzewa i podpisy obliczane

**Spróbuj:** Rozwiń Dokumenty w obu drzewach i przełącz bogatą podpis. Oba czytają tę samą Bag; nazwane wywołania zwrotne wybierają różne etykiety i ikony.

Porównaj obliczony tekst, strukturalne etykiety HTML i ikony wybrane przez nazwane metody Logic.

## Spróbuj

Wywołania zwrotne to synchroniczne nazwane metody Logic wywoływane jako `method(sourceNode, {item, path, opened, selected})`. `getLabel` zastępuje obliczanie etykiety; w przeciwnym razie `labelAttribute` poprzedza `labelCb`. Wywołania zwrotne etykiet zwracają dokładnie `{text: string}` lub `{html: string}`. HTML jest czyszczony za pomocą DOMPurify; skrypty, procedury obsługi zdarzeń i osadzone kontrolki formularza są usuwane. Zwykłe atrybuty etykiet i wartości skalarne są zawsze tekstem. `getLabelClass` zastępuje domyślne obliczanie klasy; wybrane klasy są nadal dodawane. `getIconClass` zwraca klasy CSS; pusty łańcuch ukrywa ikonę. Brak obsługi oceny łańcucha wywołania zwrotnego lub sentyneli HTML. Przełączaj bogate Dokumenty, aby zobaczyć atrybuty Bag aktualizujące oba drzewa. Te przykłady nie implementują odznak, akcji wierszy ani przeciągania/upuszczania.

**Dane przykładowe:** `03-callbacks_and_icons_data.tytx` dostarcza inicjalną Bag w Pythonie i JavaScript. Domyślne interfejsy inicjują stan interfejsu; powiązania obsługują późniejsze edycje.

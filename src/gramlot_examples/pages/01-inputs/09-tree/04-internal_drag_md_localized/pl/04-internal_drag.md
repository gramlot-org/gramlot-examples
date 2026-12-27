# Kopiuj węzły drzewa za pomocą przeciągnięcia i upuszczenia

**Spróbuj tego:** Przeciągnij dokument na Inbox lub Projects, a następnie rozwiń ten folder. Kopia pojawi się tam, a oryginał pozostanie na miejscu; Zablokowane archiwum odrzuca upuszczenie.

Przeciągnij Project brief lub Meeting notes na Inbox lub Projects, a następnie otwórz ten folder. Zablokowane archiwum odrzuca tę samą zawartość. Upuszczenie na skopiowany dokument również to odrzuca: tylko dwa zapisywalne foldery akceptują dokumenty.

## Dane najpierw

Python deklaruje Bags i oba drzewa. `onDrag` dodaje `app/document` snapshot; drzewo również dostarcza `text/plain`, `nodeattr` i `treenode`. `dropTypes` wybiera zawartość aplikacji, `dropTags` wymaga tagu dokumentu i `dropTargetCb` sprawdza rzeczywisty węzeł docelowy. Sprawdzenie uruchamia się ponownie po zwolnieniu.

`onDrop` kopiuje do Bag węzła docelowego za pomocą `setItem`. Drzewo reaguje na tę zmianę Data. W frameworku nie ma manipulacji DOM ani automatycznego przeniesienia/kopiowania. Powtórzenie kopii używa tego samego klucza dokumentu i aktualizuje istniejący wpis.

## Ukończenie

`effectAllowed='copy'` i `dropEffect='copy'` uzgadniają operację przeglądarki. `onDragEnd` aktualizuje stan gestu; lokalne dla Source `endDrag` powiadomienie następuje nawet jeśli to wywołanie zwrotne nie powiedzie się. Efekt przeglądarki nie certyfikuje powodzenia operacji aplikacji. Przyjęte upuszczenie również publikuje lokalne dla Source `onDrop` przed ukończeniem akcji. Błędy wywołania zwrotnego są zgłaszane, a przejściowa informacja zwrotna jest czyszczona; zmiany Data już dokonane nie są cofane.

Ten przyrost obsługuje natywne przeciąganie myszą wewnątrz jednej strony/renderera. Oddzielne okna przeglądarki tej samej aplikacji, wpisane wywołania zwrotne, niestandardowe podglądy Source i pliki zewnętrzne nie są tutaj wdrażane. Interakcje drag dotykowe i klawiatury nie są uwzględnione. Zawartości muszą używać obsługiwanych wartości TYTX; nieobsługiwane zagnieżdżone wartości JavaScript pozostają przypadkiem brzegowym odroczonej zależności.

**Przykładowe dane:** `04-internal_drag_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScript. Domyślne ustawienia interfejsu inicjalizują stan interfejsu; powiązania obsługują później edycje.

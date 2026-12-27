# Dostosuj etykiety drzewa i style wierszy

**Spróbuj:** Wybierz Notatki i zmień jego nazwę. Podpis zmienia się, podczas gdy klucz węzła i wybraną ścieżkę pozostają stabilne.

Style podpisów i wierszy z metadanych Bag, z oddzielnymi stanami otwartym, zamkniętym i wybranym.

## Spróbuj

`labelAttribute="caption"` używa atrybutu węzła; brakujący atrybut wraca do etykiety węzła. Puste podpisy pozostają puste. Domyślne klasy podpisu używają `labelClassOpened` lub `labelClassClosed` gdy niepuste, w przeciwnym razie `labelClass`. `selectedLabelClass` jest dodawane po wyborze. `node_class` stylizuje kontener węzła. Klasy są widoczne jako części CSS, na przykład `.styled-tree::part(caption-open)`. Otwórz Dokumenty, wybierz Notatki spotkania i zmień jego nazwę. Wybrana ścieżka pozostaje `documents.notes`.

**Przykładowe dane:** `02-labels_and_classes_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan interfejsu użytkownika; wiązania obsługują późniejsze edycje.

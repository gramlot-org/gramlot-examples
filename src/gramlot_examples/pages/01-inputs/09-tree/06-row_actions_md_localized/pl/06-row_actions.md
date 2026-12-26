# Akcje wiersza drzewa

Wybierz **Notatki**, następnie przesuń wskaźnik do **Lista kontrolna** bez klikania jej tytułu. Drzewo przenosi swój wspólny pasek akcji do Listy kontrolnej. Naciśnij jego przycisk potwierdzenia. Ścieżka, na której działano, staje się `checklist`, podczas gdy wybrana ścieżka pozostaje
`notes`. Pasek również podąża za wierszem w fokusie podczas nawigacji za pomocą klawiatury.

Przejdź do **Archiwum**. Jego `actionMode` atrybut ukrywa przycisk inspekcji, podczas gdy **Więcej**
pozostaje dostępne. Otwórz menu rozwijane i wybierz **Zarejestruj ścieżkę wiersza**. Raport teraz pokazuje `archive` i nadal pokazuje `notes` jako wybór.

Za pomocą klawiatury naciśnij Tab, aby przejść do drzewa, i użyj strzałek w górę lub w dół, aby skupić się na wierszu. Naciśnij Tab, aby dotrzeć do dostępnych akcji, a następnie Enter, aby aktywować jedną.

Drzewo akceptuje jedno `rowActions` dziecko. Zawiera tutaj przycisk i menu rozwijane. Nazwana `actionState` metoda otrzymuje `{item, path, action, state}`
dla każdego formantu z `rowAction` kodem i zwraca `{hidden, icon, title}`
synchronicznie. Kontroler akcji i menu otrzymują `item` i
`path` wiersza z paska. Ich jedynym efektem jest aktualizacja raportu strony.

# Hierarchiczne wybory

Otwórz **Dokumenty** i sprawdź gałąź dokumentów bez jej rozwijania. W Pythonie i JavaScripcie `eagerCheck` ładuje elementy podrzędne **katalogu** natychmiast. Wybrane ścieżki pokazują `documents.catalog.guide` i `documents.catalog.reference` podczas gdy gałąź pozostaje zamknięta. Rozwiń gałąź, aby sprawdzić dwa zaznaczenia. **Wyczyść** usuwa edytowalny wybór. Elementy stałe i zablokowane zachowują swoje pierwotne stany.

Początkowa Bag Data zawiera dwa wyłączone elementy i ich atrybuty zaznaczenia. Zdalna gałąź dostarcza elementy podrzędne katalogu. Ten sam widget checkBoxText renderuje drzewo, stosuje stany wyłączenia i zapisuje wybrane ścieżki do Data. Escape zamyka jej popup.

Hierarchia może również używać unikatowych kodów węzłów jako identyfikatorów. Atrybuty code i caption pozwalają zmieniać wyświetlane nazwy, podczas gdy zaznaczenia zachowują swoją przechowywańą tożsamość.

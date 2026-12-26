# Główny dostawca

Wybierz dostawcę za pomocą pierwszej kolumny. **Wybrany ID** pokazuje wartość przechowywaną w `product.primary_supplier_id`początkowy `SUP02`. Kliknięcie tego przycisku radiowego ponownie utrzymuje jego zaznaczenie. Wyszukaj innego dostawcę: wybrany ID pozostaje niezmieniony, nawet gdy jego wiersz znika. Wyczyść wyszukiwanie, aby ponownie zobaczyć zaznaczone przyciski radiowe.

## Deklaracja

- `check="single"` używa przycisku radiowego zamiast pola wyboru wielokrotnego wyboru.
- `checked="^product.primary_supplier_id"` wiąże jeden skalarny ID w rekordzie produktu.
- `checkedField="supplier_id"` odczytuje tożsamość z każdego wiersza dostawcy.
- `primary` nazwy kolumny prezentacji; nie dodaje pól logicznych do dostawców.

Zewnętrzna aktualizacja danych zmienia wybrany przycisk radiowy. Pusta wartość oznacza brak wyboru. Tekstowe i numeryczne ID zachowują swój typ: `12` i `"12"` są różne. Przykładowe dane są współużytkowane przez Python i JavaScript; żaden endpoint nie jest potrzebny.

Interakcja działa również na częściowych/okienkowanych magazynach: niezaładowane zaznaczenia są zachowywane, a nowo załadowane wiersze porównują ich ID z tą samą wartością powiązaną. Potrzebny jest tylko jeden ID, więc ta operacja nie wymaga załadowania wszystkich dostawców. Przykład używa pełnego małego magazynu do lokalnego wyszukiwania. Zmienia tylko dane; utrwalenie produktu używa zwykłego mechanizmu formularza/zapisywania aplikacji.

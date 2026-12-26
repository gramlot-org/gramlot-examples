# Pola liczbowe

**Spróbuj:** Wprowadź liczbę dziesiętną, a następnie spróbuj nieprawidłowego tekstu i opuść pole. Porównaj edytowalny szkic z zaakceptowaną wartością liczbową i jej sformatowaną kopią.

Spróbuj przecinka dziesiętnego, liczby całkowitej i dokładnego Decimal. Nieprawidłowy tekst pozostaje w polu bez zmian w Data.

**Wykorzystuje:** kolekcję wejściową 0.3, labelbox, typizowaną Data, ustawienia regionalne strony i formatowanie Gramlot. Brak wywołań punktów końcowych lub silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

Ustawienia regionalne strony to `it-IT`: wprowadź `38,25`, bez separatorów tysięcy. Kwota akceptuje 0–100; pole liczby całkowitej odrzuca ułamki. `dtype="N"` przechowuje Decimal, w tym cyfry poza bezpiecznym zakresem liczb całkowitych JavaScript. `format="0.00"` kontroluje wyświetlanie, nie przechowywaną precyzję. Pole dokładnego Decimal rozpoczyna się od `9007199254740993.25`i przechowywana wartość zachowuje każdą cyfrę: w Pythonie wartość początkowa to `Decimal`; JavaScript tworzy tę samą wartość za pomocą `createDecimal`; importowany z `@gramlot/gramlot/page`.

Spróbuj `38x`: pozostaje widoczny z błędem, podczas gdy poprzednia wartość Data pozostaje niezmieniona. Wyczyść pole, aby wpisać null. Wprowadzenie lub opuszczenie pola zatwierdza prawidłowy szkic; Escape przywraca ostatnią zaakceptowaną wartość. Przy edycji na żywo każde kompletne prawidłowe wejście aktualizuje Data. Częściowe lub nieprawidłowe wejście nigdy nie zastępuje wartości.

Ustaw pola na tylko do odczytu; spróbuj wariantów układu etykiet z Ustawienia (⚙) w stopce galerii. Wszystkie pola liczbowe zachowują wspólny kontrakt labelbox (`lbl_` i `box_`). Karty pozostają w granicach 24rem.

**Przykładowe dane:** `03-number_textbox_data.tytx` dostarcza początkową Bag w Pythonie i JavaScript. Domyślne ustawienia interfejsu inicjują stan interfejsu użytkownika; wiązania obsługują późniejsze edycje.

</details>

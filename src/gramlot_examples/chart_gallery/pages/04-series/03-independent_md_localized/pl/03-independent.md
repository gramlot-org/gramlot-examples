# Serie niezależne

Porównaj dwa instrumenty, które zgłaszają swoje pomiary w różnych czasach.

## Spróbuj

Referencja osiąga szczyt w sekundzie 4. Sonda osiąga maksimum w sekundzie 6. Wybierz **Zegar referencyjny** aby wyrównać oba szczyty według wiersza, a następnie wróć do **Zegar sondy** aby odzyskać ich rzeczywisty czas.

## Jak to działa

Referencja używa `captionField="second"`. Mapowanie w `.options.xFields.probe` wybiera kolumnę X tylko dla sondy. Jej wartości Y nigdy się nie zmieniają. Obie kolumny zawierają ściśle rosnące sekundy. Traktowanie numeru wiersza jako współdzielonego znacznika czasu ukryłoby opóźnienie.

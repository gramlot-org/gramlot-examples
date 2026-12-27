# Przesuwanie, obracanie i powiększanie karty

Powierzchnia gestów i cztery pola numeryczne współdzielą tę samą pozycję w Data. Osobne powiązanie stylu przesuwa kartę wewnątrz sceny.

## Spróbuj

1. Przeciągnij scenę myszą, piórem lub jednym palcem. **X** i **Y** podążają za przeciągnięciem, a karta porusza się wraz z nimi.
2. Na ekranie dotykowym rozsuń lub złącz dwa palce, aby powiększyć. Obróć je, aby obrócić, lub przesuń je razem, aby przesunąć. Podnieś jeden palec i kontynuuj przeciąganie drugim. Licznik ukończenia aktualizuje się po podniesienia ostatniego palca, pod warunkiem że ostateczna pozycja różni się od pozycji początkowej.
3. Zmień **Kąt** lub **Powiększenie** za pomocą pól numerycznych. Użyj separatora dziesiętnego swojej lokalizacji dla wartości ułamkowych, takich jak `1.5` w angielskim lub `1,5` we włoskim. Karta porusza się przez te same powiązania, podczas gdy licznik ukończenia i ostatni raport gestu zachowują swoje poprzednie wartości.
4. Edytuj **Notatka karty**, przesuń kartę, a następnie naciśnij **Resetuj pozycję**. Pozycja powraca do oryginalnych wartości, a notatka zachowuje tekst. Reset przywraca również kartę do widoku, jeśli przesuniesz ją poza przyciętą scenę.

## Jak to działa

`transformPane` śledzi gest i zapisuje `x`, `y`, `rotate` i `zoom` poprzez zwykłe reaktywne wskaźniki. Tutaj wskaźniki te wskazują na `pose` Bag zainicjowany przez towarzyszący plik danych TYTX. X i Y to przesunięcia pikselowe, obrót jest w stopniach, a powiększenie to współczynnik skalowania. Okienko ogranicza powiększenie do 0,5–3 w krokach 0,01.

A `dataFormula` odczytuje te same cztery ścieżki i generuje deklarację transformacji CSS. Podrzędna karta odczytuje tę deklarację poprzez jej `style` powiązanie, dzięki czemu scena pozostaje stała, podczas gdy karta się porusza. Pola numeryczne i polecenie resetowania piszą na te same ścieżki pozycji. Pola wymagają wartości, ponieważ powierzchnia gestów potrzebuje liczb skończonych.

Nazwana `onEnd` Metoda Logic otrzymuje ostateczne cztery wartości i rejestruje je w Data. Nieruchomy gest lub anulowanie go nie uruchamia. Moduł Logic jest współdzielony przez wersje Python i JavaScript.

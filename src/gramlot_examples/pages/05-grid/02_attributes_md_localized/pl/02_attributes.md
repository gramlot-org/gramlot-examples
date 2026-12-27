# Wiersze jako atrybuty

Odczytuj ten sam rodzaj rekordów z atrybutów węzłów, z typowanymi komórkami liczbowymi i logicznymi.

## Spróbuj

Inspektor Data: wartość wiersza jest pusta, a jego pola są atrybutami. Zero i fałsz pozostają widoczne.

## Przeczytaj kod

`rowMode='attributes'` odczytuje pola z atrybutów każdego węzła wiersza. `dtype='L'`, `dtype='N'` i `dtype='B'` deklaruj liczby całkowite, liczby i wartości logiczne. Format ceny zmienia tylko wyświetlanie: sortowanie nadal używa pierwotnej liczby. Porównaj zerową ilość i flagę dostępności fałsz z Data.

Sąsiadujący `_data.tytx` dostarcza przykładowe wiersze. Komórki są tylko do odczytu. Użyj ustawień galerii, aby porównać motywy i tryb jasny/ciemny. Przeładowanie przywraca przykładowe Data; te przykłady nie są zapisywane na serwerze.

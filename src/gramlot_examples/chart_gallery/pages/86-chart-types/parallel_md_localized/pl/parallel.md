# Współrzędne równoległe

Porównaj samochody na pięciu osiach numerycznych.

## Spróbuj

Edytuj wartość w siatce. Linia tego samochodu załamuje się na osi tej kolumny. Przeciągnij wzdłuż osi na wykresie, aby wyróżnić linie przechodzące przez ten zakres.

Opróżnij komórkę: linia nie ma punktu na tej osi, nigdy zera.

## Przeczytaj deklaracje

- Każdy wiersz to jedna polilinia. `captionField='car'` to jej nazwa w etykiecie narzędzia.
- Każda miara w `measures` to jedna oś pionowa, nazwana jej podpisem w `seriesOptions`.
- `seriesOptions` może zawierać `min` i `max` dla miary; w przeciwnym razie oś podąża za danymi.
- Wykres i siatka odczytują tę samą `.rows` Bag.
- Tylko silnik ECharts rysuje współrzędne równoległe.

## Czego to uczy

Osie o różnych jednostkach siedzą obok siebie, ponieważ każda ma własną skalę. Wykres pokazuje, jak wiersze się porównują, a nie jak duża jest suma.

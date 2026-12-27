# Radar

Porównaj produkty na pięciu kryteriach.

## Spróbuj

Edytuj wynik w siatce. Wielokąt tego produktu porusza się na osi tego kryterium.

Każda oś kończy się na największym wyniku w jej kolumnie. **Szybkość** jest inna: jej maksimum jest ustalone na 10 w opcjach serii, więc obniżenie każdego wyniku szybkości nie zmienia jego skali.

Opróżnij komórkę: produkt traci swój wielokąt. Wielokąt potrzebuje wartości na każdej osi, a pusty wierzchołek siedziałby w centrum jak zero.

## Przeczytaj deklaracje

- Każdy wiersz to jeden wielokąt. `captionField='product'` wskazuje go w legendzie i etykietce.
- Każdy pomiar to jedna oś. `measures` zawiera listę kryteriów; podpis w `seriesOptions` to nazwa osi.
- `seriesOptions` może mieć `min` i `max` dla pomiaru. Bez nich oś podąża za danymi.
- Siatka i wykres odczytują ten sam `.rows` Bag, więc edycja dociera do obu.
- Tylko silnik ECharts rysuje radar.

## Czego się z tego nauczyć

Kolumny pomiarów decydują o kształcie wykresu. Dodanie kolumny numerycznej do `measures` dodaje oś.

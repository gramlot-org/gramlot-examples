# Świecznik

Śledź akcję przez dwadzieścia dni handlowych.

## Spróbuj

Edytuj cenę w siatce. Świeca danego dnia się przesuwa.

Opróżnij komórkę: dzień znika z wykresu. Pusta cena to brak ceny, nigdy nie jest rysowana jako zero.

## Przeczytaj deklaracje

- Każdy wiersz to jedna świeca. `captionField='day'` to kategoria na osi poziomej, w kolejności wierszy.
- `chartCandlestick` przyjmuje jeden atrybut na miarę: `open`, `high`, `low` i `close`. Wszystkie cztery są wymagane: Konstruktor odrzuca element bez jednego.
- `upColor` i `downColor` w `seriesOptions` pierwszego zestawu miar ustawiają kolory świec. Bez nich ECharts używa własnych.
- Siatka i wykres odczytują ten sam `.rows` Bag, więc edycja dociera do obu.
- Tylko silnik ECharts rysuje świecznik.

## Czego to uczy

Każdy atrybut nazwę kolumny jednej miary. Typ wykresu nie zwraca uwagi na nazwy kolumn.

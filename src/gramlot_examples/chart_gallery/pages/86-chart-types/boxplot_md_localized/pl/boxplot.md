# Wykres pudełkowy

Porównaj rozkład wyników pięciu zespołów.

## Spróbuj

Edytuj statystykę w siatce. Pudełko tego zespołu się zmienia.

Spraw, aby wiersz się zmniejszył, na przykład Q1 powyżej mediany: wykres pokazuje błąd, który nazywa zespół.

Opróżnij komórkę: zespół znika z wykresu.

## Przeczytaj deklaracje

- Każdy wiersz to jedno pudełko. `captionField='group'` jest kategorią na osi poziomej.
- `chartBoxplot` przyjmuje jeden atrybut na statystykę: `min`, `q1`, `median`, `q3` i `max`. Tutaj nazywają kolumny `minimum`, `q1`, `median`, `q3` i `maximum`. Wszystkie pięć jest wymaganych.
- Wykres nie oblicza statystyk. Dane surowe nie są akceptowane: host dostarcza pięć wartości na pudełko.
- Siatka i wykres czytają ten sam `.rows` Bag, więc edycja dociera do obu.
- Tylko silnik ECharts rysuje wykres pudełkowy.

## Co to uczy

Wykres pudełkowy jest rysowany na podstawie wartości podsumowujących. Ich obliczanie na podstawie surowych próbek należy do części znajdujące się przed wykresem.

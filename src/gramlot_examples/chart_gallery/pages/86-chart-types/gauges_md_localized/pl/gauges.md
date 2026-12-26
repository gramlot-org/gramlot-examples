# Mierniki

Wyświetl jedną wartość na tarczy z igłą, pierścieniu postępu lub łuku półkolistym.

## Spróbuj

Przesuń **Wartość**. Trzy mierniki u góry za nią podążają. Ustaw **Wartość** powyżej **Maksimum** lub poniżej **Minimum**: tarcza zatrzymuje się na końcu, tekst wciąż pokazuje rzeczywistą wartość. Zmień **Minimum** i **Maksimum** aby przeskalować tarczę.

Edytuj **Progi**. Każda para `value:color` rozpoczyna kolor przy tej wartości i stosuje się w górę. Poniżej pierwszej wartości miernik używa akcentu motywu. Kolor to nazwa lub kod szesnastkowy, ponieważ przecinki oddzielają pary. Napisz `0:#67c23a,65:#e6a23c,85:#c23531` na zielony początek.

Edytuj **Maska**. `{}` reprezentuje wartość: `{} %`, `{} of 100`, `CPU {}`.

Wybierz **Prezentacja**. Ustawia prezentację dolnego miernika. Trzy mierniki u góry ustalają swoje: `needle`, `ring` i `arc`.

Dolny miernik czyta `^.cpu?percent`: wartością jest atrybut `percent` węzła Dane `.cpu`a jego suwak zapisuje ten atrybut.

## Przeczytaj deklaracje

- `gauge('^.value', ...)` przyjmuje wartość węzła jako pierwszy argument, jak `span`. Miernik nigdy nie zapisuje Danych.
- `min`, `max`, `mask`, `thresholds`, `presentation` i `caption` akceptują `^` wiązania. Zmiana przerysowuje miernik.
- `^.cpu?percent` wskazuje atrybut węzła Dane. `gauges_data.tytx` ustawia jego wartość początkową na 38.
- Puste Dane pokazują powiadomienie informacyjne Brak wartości z Więcej informacji; nigdy zero.
- Kolory, tło i tekst podążają za motywem jasnym lub ciemnym.

## Czego się stąd nauczysz

Jedna wartość nie wymaga wierszy ani magazynu. Element czyta tę samą składnię wskaźnika co każdy inny węzeł i przechowuje swoje ustawienia w Danych, więc kontroler lub formularz mogą je zmienić.

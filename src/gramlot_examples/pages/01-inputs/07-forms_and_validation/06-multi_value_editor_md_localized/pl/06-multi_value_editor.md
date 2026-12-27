# Edytuj licznik za pomocą multiValueEditor

Zmień **Tytuł** na *Przebyta trasa w milach*, ustaw **Licznik** na *5* i zmień nazwę przycisku *Dodaj milę*.
Naciśnij go raz. Podgląd i edytor pokazują *6*. Włącz **Wyłączone** aby zapobiec kolejnemu zwiększeniu.

## Dodaj właściwość

1. W **Atrybuty przycisku**, usuń **Wyłączone** z **×**. Możesz teraz nacisnąć przycisk ponownie.
2. Otwórz **Nazwa właściwości**, wybierz `disabled` z sugestii i naciśnij **+**. Pole wyboru pojawia się ponownie, ponieważ opis pola nadal deklaruje wartość logiczną.
3. W **Wartości licznika**, wpisz `goal` jako nową nazwę właściwości, wybierz **Liczba** i naciśnij **+**. Enter *20* w nowym wierszu. Otwórz Inspektora, aby znaleźć `counter.score.goal` w Data. Podgląd wyświetla tylko pola, które odczytuje, więc dodanie celu nie zmienia licznika.

## Śledź edycję

Dwaj edytorzy używają różnych części tej samej Data Bag.

| Edytor | Gdzie żyją pola | Wiązanie w podglądzie |
| --- | --- | --- |
| Atrybuty przycisku | Atrybuty `.props` węzła | `^.props?variant` |
| Wartości licznika | Potomkowie `.score` Bag | `^.score.count` |

Z `rowMode="attributes"`przycisk odczytuje podpis, wariant i stan wyłączenia z jednego węzła. Z `rowMode="values"`licznik odczytuje wartość tekstową, liczbę całkowitą i kolor z trzech węzłów podrzędnych. Przycisk zapisuje w tej samej `.score.count` którą pokazuje drugi edytor.

Każdy `fields` Bag opisuje, jak edytować dane. Jego etykiety węzłów odpowiadają nazwom właściwości. Zobacz też `label` atrybut dostarcza widoczny podpis, `dtype` określa typ wartości i
`widget` wybiera konkretną kontrolę. Wariant używa `filteringSelect` z czterema opcjami. Akcent używa `colorpicker`. Zmień to, aby zmienić kolor paska obok licznika.

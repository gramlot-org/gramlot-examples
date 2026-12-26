# Formuły wierszy · sumy, VAT i łańcuchy

Kolumna z `formula` oblicza jej pole dla każdego wiersza i zapisuje wynik do wiersza Bag. Poniższe linie zamówienia obliczają sumę wiersza, kwotę VAT i kwotę brutto.

## Spróbuj

- Zmień Ilość w wierszu i opuść komórkę. Suma, kwota VAT i Brutto następują w
  tym wierszu.
- Zmień **VAT %** powyżej siatki podczas pisania (`live=True`). Kwota VAT i
  kwota brutto każdego wiersza następują; Data strony `sample.vat` jest wejściem.
- Zmień Cenę jednostkową. Suma, następnie kwota VAT, następnie Brutto są przeliczane w tym
  porządku.
- Otwórz Inspektora: wyniki formuł są zapisywane w węzłach wierszy, więc każda
  inna siatka lub formularz w tych samych wierszach je widzi.

## Przeczytaj kod

```python
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('tax', dtype='N', formula='total * vat / 100',
         formula_vat='^.vat', calculated=True)
s.column('gross', dtype='N', formula='total + tax', calculated=True)
```

Nazwy formuł odnoszą się do pól wiersza i do `formula_<name>` parametrów. `formula_vat`
napisane `^.vat` przelicza się, gdy zmieni się ta Data; `=path` odczytałaby aktualną wartość bez wyzwolenia, a każda inna wartość jest literałem. Ścieżka jest względna do kontenera `datapath`; tutaj `sample`.

Kolumny tworzą łańcuch: `gross` zależy od `tax`; co zależy od `total`. Siatka ewaluuje je w porządku zależności, gdziekolwiek zostały zadeklarowane, i odrzuca cykl. `calculated=True` oblicza formułę, gdy siatka się konfiguruje; inaczej pierw uruchamia się, gdy zmieni się zależność.

Ceny i VAT to dokładne wartości Decimal (`dtype='N'`). Formuły tutaj to zwykła arytmetyka, więc są ewaluowane bez kompilacji kodu i zachowują precyzję Decimal. Formuła się przelicza, gdy zatwierdzona wartość dotrze do Bag, a nie podczas wpisywania roboczej wersji. Możliwe są również inne wyrażenia JavaScript; działają tylko z wbudowanego `struct` i wymagają strony, która pozwala na ewaluację wbudowaną.

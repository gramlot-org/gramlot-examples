# Numeracja i sumy bieżące

Trzy formuły nie są przechowywane w wierszach. Każda siatka oblicza je na swoich widocznych wierszach, w swojej kolejności:

- `#` to numer wiersza, od 1.
- `+=total` to suma bieżąca `total`.

`%=total` jest inne: to procent każdego wiersza z całkowitej wartości kolumny we wszystkich wierszach i jest zapisywane w wierszu Bag jak zwykła formuła.

## Spróbuj

- Przeczytaj **#** kolumnę i **Bieżące** kolumnę: suma bieżąca rośnie
  wiersz po wierszu i kończy się na sumie zamówienia.
- Sortuj Cenę jednostkową malejąco. Liczby restartują od 1 w nowej kolejności i
  suma bieżąca kumuluje się w tej kolejności.
- Wpisz `lamp` w polu wyszukiwania. Dwa widoczne wiersze mają numery 1 i 2 i
  suma bieżąca restartuje. Komórki tych dwóch kolumn mają inne
  tło: numerują tylko widoczne wiersze. Numery nagłówków wierszy
  siatki z `rowHeaders=True` zachowują się tak samo.
- Wyczyść wyszukiwanie. Liczby powracają do 1..8 i tło znika.
- **% całości** nie zmienia się wraz z wyszukiwaniem: obejmuje wszystkie wiersze.

Sortowanie lub wyszukiwanie według `#` lub według sumy bieżącej to błąd, ponieważ te wartości wynikają z kolejności i nie są przechowywanymi polami; kliknięcie ich nagłówków nie sortuje.

## Przeczytaj kod

```python
s.column('position', name='#', formula='#')
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('running', dtype='N', formula='+=total')
s.column('share', dtype='N', formula='%=total', calculated=True)
```

Formuła zależna od wartości widoku jest również wartością widoku. Odrębne tło to kolor motywu `--gramlot-grid-filtered-numbering-background`. Dwie siatki na tych samych wierszach pokazywałyby każda swoją numerację.

# Narzędzia paska narzędzi · eksport, drukowanie i numery wierszy

Jeden FrameGrid nad ośmioma wierszami zamówienia. Trzy przełączniki logiczne dodają narzędzia paska narzędzi:
`export=True`, `printRows=True` i `advancedTools=True`. Każde narzędzie to polecenie paska narzędzi, które osiąga siatkę swojej ramki.

## Spróbuj

- Wpisz `lamp` w polu wyszukiwania. Pozostają dwa wiersze.
- Otwórz ikonę pobierania (jej etykieta to **Eksport**) i wybierz **CSV**. Przeglądarka pobiera `grid.csv` z dwoma
  widocznymi wierszami w kolejności wyświetlania, najpierw nagłówkami kolumn i wartościami takimi jak siatka
  je pokazuje.
- Sortuj Cenę jednostkową w porządku malejącym, wyczyść wyszukiwanie i eksportuj **JSON**. Plik
  jest tablicą obiektów klucze według pola, z wartościami surowymi, w porządku sortowania.
- Eksportuj **TYTX**, **XML** i **Excel**. TYTX i XML zachowują etykiety wierszy. Excel
  zapisuje liczby jako komórki numeryczne.
- Wybierz **Drukuj**. Przeglądarka drukuje widoczne wiersze jako zwykłą tabelę.
- Otwórz **…** menu (**Narzędzia zaawansowane**) i wybierz **Numery wierszy**. Numery wierszy się pojawiają;
  wybierz je ponownie, aby je ukryć. Menu powtarza Eksport i Drukuj.

## Przeczytaj kod

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True,
    export=True, printRows=True, advancedTools=True, height='340px')
```

`export=True` oferuje CSV, JSON, TYTX, XML i Excel. Lista taka jak
`export='csv,json'` ogranicza formaty. Nazwa pliku to etykieta siatki plus rozszerzenie formatu. Eksportowane są tylko widoczne wiersze i widoczne kolumny, więc wyszukiwanie, sortowanie lub filtr kolumny zmienia plik.

`printRows` i `advancedTools` podążają za tym samym wzorem co `searchOn`: przełącznik na ramce komponuje pasek narzędzi `menuline` którego polecenie należy do `grid`
przestrzeni nazw. `grid:lineNumbers` przełącza `rowHeaders`. Wartość literalna zmienia Source siatki; a `^` wskaźnik zamiast tego zapisuje Data.

Przykładowe wiersze znajdują się w sąsiednich `_data.tytx`. z dokładnymi cenami dziesiętnego. Nic nie jest wysyłane na serwer.

# Sumy w stopce

Wiersz stopki sumuje kolumny. `footer='Totals'` pokazuje wiersz z napisem, i
`totalize=True` na kolumnie sumuje jej pole.

## Spróbuj

- Przeczytaj stopkę: całkowitą ilość i sumę zamówienia, sformatowaną za pomocą
  `footer_format='0.00'`.
- Poniżej siatki, **Suma zamówienia** to element strony odczytujący tę samą sumę z
  `^.totalize.total` w Data.
- Szukaj `lamp`. Siatka pokazuje dwa wiersze, ale stopka i suma strony
  się nie zmieniają: sumy obejmują każdy wiersz magazynu, nie tylko wyświetlane.
- Otwórz Inspector i znajdź `sample.totalize`. Siatka zapisuje jedną ścieżkę dla każdej
  kolumny sumowanej.

## Przeczytaj kod

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', footer='Totals', searchOn=True, height='340px')
s.column('quantity', dtype='L', totalize=True)
s.column('total', dtype='N', formula='quantity * price', calculated=True,
         totalize=True, footer_format='0.00')
main_content.div().span('^.totalize.total', dtype='N', format='0.00')
```

`footer=True` pokazuje wiersz bez napisu. `totalize=True` publikuje sumę do
`.totalize.<field>` względem Source siatki. Wartość tekstowa, `totalize='.summary.done'`daje inną ścieżkę Data. Sumy są publikowane również gdy stopka nie jest wyświetlana. Wartości logiczne liczą się jako 0 i 1.

`footer_value` ustawia stały tekst stopki dla kolumny. Suma, która nie może być obliczona, jest publikowana jako null i wyświetlana jako myślnik z błędem w podpowiedzi. Sumy filtrowanych wierszy nie są publikowane.

# Narzędzia wierszy · dodawanie, duplikowanie i usuwanie

Trzy dodatkowe przełączniki z `frameGrid` zmieniają wiersze magazynu Bag:
`addrow`, `duprow` i `delrow`. Potrzebują edytowalnej kolumny oraz `duprow` i
`delrow` wymagają również trybu wyboru. `gridsemaphore` pokazuje stan edycji.

## Spróbuj

- Wybierz **Dodaj wiersz**. Wiersz pojawia się na końcu z opisem `New item` i
  ilością 1, wartościami z `addrow_defaults`. Kliknij dwukrotnie komórkę, aby ją edytować.
- Wybierz dwa wiersze (Ctrl/Cmd+klik) i wybierz **Duplikuj**. Każdy wybrany wiersz jest
  kopiowany do nowego wiersza z nową tożsamością.
- Wybierz wiersz i wybierz **Usuń**. Wybrane wiersze są usuwane.
- Obserwuj **Błędy** i **Zmiany** liczniki na końcu paska narzędzi. Dodanie,
  duplikowanie lub usunięcie wiersza zwiększa **Zmiany**; nieprawidłowa wartość w edytowanym
  komórce zwiększa **Błędy**.

## Przeczytaj kod

```python
frame = main_content.frameGrid(
    datapath='sample', storepath='.rows', rowMode='attributes',
    selectionMode='multi', addrow=True,
    addrow_defaults={'description': 'New item', 'quantity': 1},
    duprow=True, delrow=True, gridsemaphore=True, height='340px')
```

Każde narzędzie to polecenie paska narzędzi z `grid` przestrzeni nazw: `grid:addrow`,
`grid:duprow` i `grid:delrow`. Zmieniają wiersz Bag, więc formuły, sumy i sesja edycji widzą nowe wiersze jak każdą inną zmianę.

`gridsemaphore=True` dodaje `editingStatus` do paska narzędzi. Ramka staje się formularzem, którego sesję używa siatka, więc ramka potrzebuje własnego `datapath`; tutaj jest
`sample`. Bez edytowalnej kolumny lub bez trybu wyboru dla `duprow` i
`delrow`. siatka zgłasza błąd podczas konfiguracji. Przeładowanie przykładu przywraca przykładowe dane: nic nie jest zapisywane w bazie danych.

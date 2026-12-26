# Zaznaczenie · brak, pojedyncze i wielokrotne

Siatka zaznacza wiersze zgodnie z `selectionMode`. Grupa przycisków radiowych powyżej siatki zapisuje tryb do Data, a siatka go odczytuje. Lista poniżej siatki pokazuje, co siatka publikuje.

## Spróbuj

- Wybierz **Wielokrotne** (domyślnie). Kliknij wiersz, a następnie Ctrl/Cmd+kliknij inny, aby przełączyć
  go, i Shift+kliknij, aby wybrać zakres od pierwszego. Ctrl/Cmd+A wybiera
  każdy widoczny wiersz.
- Odczytaj **selectedPkeys**: tożsamości wybranych wierszy w kolejności
  zaznaczenia. **selectedId** to bieżący wiersz. **selected_description** wyświetla
  różne opisy. **selectionLength** liczy wybrane wiersze.
- Wybierz **Pojedyncze**. Kliknięcie zaznacza jeden wiersz, a strzałki w górę/dół przesuwają bieżący wiersz.
  Wiersze już zaznaczone pozostają zaznaczone do następnego kliknięcia.
- Wybierz **Brak**. Zaznaczenie jest wyczyszczone, kliknięcia nic nie zaznaczają, a lista
  pozostaje pusta.
- Sortuj nagłówek lub szukaj za pomocą filtru, który wyklucza zaznaczony wiersz: sortowanie zachowuje
  zaznaczenie, ale wiersz znikający z widoku traci zaznaczenie.

## Przeczytaj kod

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', rowHeaders=True,
    selectionMode='^.mode', selectedId='^.id', selectedPkeys='^.keys',
    selected_description='^.names', height='300px')
```

Tożsamość wiersza to jego etykieta węzła (`r1`, `r2`, ...). Ścieżka publikacji jest zapisywana tylko wtedy, gdy siatka ją zadeklaruje: `selectedId`, `selectedPkeys` rodzina `selected_<field>` są podane tutaj. `selectionLength` jest zawsze zapisywany obok innych ścieżek siatki. Inne ścieżki, takie jak `selectedIndex`, `selectedRowidx`,
`selectedNodes` i `selectedRowData` działają w ten sam sposób.

Siatka deklaruje `selectionMode` i `selected_<field>`, dlatego `frameGrid` kieruje je do siatki bez prefiksu. Ścieżki są względne do kontenera
`datapath`, dlatego strona poniżej siatki je odczytuje za pomocą `^.id`, `^.keys`, `^.names`
i `^.selectionLength`. Zaznaczenie nigdy nie jest liczone jako zmiana edycji.

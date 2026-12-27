# Szukaj · tekst, liczby i daty

Jedna FrameGrid, osiem przykładowych produktów i jedna kontrolka wyszukiwania. Zaokrąglone pole zawiera selektor kolumny, ikonę wyszukiwania i wewnętrzny przycisk czyszczenia. Przycisk czyszczenia pojawia się tylko gdy jest tekst. Etykieta kolumny ma osobne subtelne tło; fokus używa neutralnego obramowania bez zewnętrznego halo. Kliknij obwiedzione ikonę informacji, aby uzyskać instrukcje dostosowane do wybranej kolumny.

## Wypróbuj

| Wybierz | Wpisz | Wynik |
| --- | --- | --- |
| Wszystkie kolumny | `lamp` | Lampa z mosiądzu i Lampa biurkowa |
| Produkt | `lamp\|desk` | Lampa z mosiądzu, Biurko dębowe i Lampa biurkowa |
| Kategoria | `^Furniture$` | Cztery rekordy mebli |
| Ilość | `> 2` | Cztery produkty z więcej niż dwoma jednostkami |
| Ilość | `= 0` | Lampa wisząca |
| Cena jednostkowa | `<= 100` | Lampa z mosiądzu, Lampa biurkowa i Lampa ścienna |
| Zaktualizowano | `>= 2026-10-15` | Pięć produktów zaktualizowanych w lub po 15 października |

Tekst to wyrażenie regularne bez rozróżniania wielkości liter. Zwykłe słowo wyszukuje wszędzie;
`^` i `$` zakotwicz jego początek/koniec, i `|` oznacza jedną z alternatyw. **Wszystkie kolumny**
przeszukują ich wyświetlany tekst. Wybrana kolumna liczby/daty porównuje jej surową wartość Bag, używając `=`, `>`, `>=`, `<`, `<=` lub `!` (nie równo).

Użyj separatora dziesiętnego i dat lokalnych z lokalizacji przeglądarki; daty ISO są również akceptowane. Żadna lokalizacja nie jest wymuszana na tej stronie. Wejście pozostaje wizualnie puste, dopóki nie wpiszesz. Kliknij **Instrukcje wyszukiwania** (obwiedzione i), aby zobaczyć składnię wybranej kolumny; kliknij poza lub naciśnij Escape, aby zamknąć instrukcje.

Wpisz `>` samodzielnie w Ilość: pojawi się wyjaśnienie i ostatni prawidłowy wynik pozostanie widoczny. Dokończ porównanie, aby je zastosować. Wewnętrzne **×** lub **Escape**
czyści wejście i przywraca wszystkie wiersze. Zmiana kolumn czyści stare zapytanie. Sortowanie nagłówka, wyszukiwanie, a następnie czyszczenie zachowuje bieżące sortowanie.

## Przeczytaj kod

```python
frame = pane.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True, height='330px')
s = frame.grid.struct()
s.column('description', name='Product')
s.column('quantity', name='Quantity', dtype='L')
s.column('price', name='Unit price', dtype='N')
s.column('updated', name='Updated', dtype='D')
```

`searchOn=True` włącza Wszystkie kolumny plus zadeklarowane kolumny. Użyj
`searchOn='Product:description,Stock:quantity'` dla ograniczonego menu z własnymi podpisami, lub `searchOn='*LRN'` dla samych kolumn numerycznych.

Zaakceptowany filtr i pochodzące `filtered` pozycje należą do widoku kolekcji tej siatki. Oryginalne rekordy Bag są współdzielone i niezmienione. Wyszukiwanie jest rezydentne i nie wysyła zapytania do serwera. Sąsiednia `_data.tytx` przechowuje przykładowe dane; Python i JavaScript tworzą równoważne Source. Lekcja nie dodaje filtrowania lokalnego aplikacji, programów obsługi zdarzeń ani duplikowania stylów komponentów.

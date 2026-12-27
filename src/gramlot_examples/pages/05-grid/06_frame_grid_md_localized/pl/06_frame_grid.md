# FrameGrid

Ramka łączy siatkę tylko do odczytu ze zwykłymi paskami poleceń. Zmień motyw, kolory lub tryb jasny/ciemny w **ustawienia galerii**: strona podąża za galerią bez własnego selektora motywu.

## Spróbuj

- Kliknij nagłówek kolumny, aby posortować; Shift+klik dodaje kryteria z widocznym priorytetem.
- Przeciągnij wiersz, aby ustawić kolejność ręczną. Zmienia to indeksy tego widoku i czyści sortowanie,
  podczas gdy fizyczna kolejność węzła Bag pozostaje niezmieniona.

- Przewijaj poziomo przez Szczegóły zamówienia, Dostawę i Alternatywy. Zobacz też
  pasek przewijania należy do wierszy, poniżej nagłówków.
- Użyj **Aktualizuj pierwszą cenę**: polecenie osiąga centralną siatkę i aktualizuje
  jej pierwszy wiersz w Worku Danych. **Usuń ostatni wiersz** również aktualizuje liczbę.
- Zawęź podgląd. Wspólny pasek narzędzi przenosi swoją grupę akcji do przepełnienia.
- Przeciągnij nagłówek kolumny, aby go przenieść. Zachowuje swoją oryginalną grupę: kolorowy pas
  dzieli się na ciągłe przebiegi i łączy się ponownie, gdy jego kolumny stają się sąsiadujące.
- Przeciągnij prawą krawędź nagłówka, aby zmienić rozmiar; Escape anuluje podgląd. Klawisze strzałek na
  uchwyt zmiany rozmiaru dostosowuje szerokość; Alt+Strzałka na nagłówku przenosi kolumnę.
- Notatki używają starszej `white_space='pre-wrap'` właściwość. Grupa `background` i
  `color` używają zmiennych palety, więc paski podążają za motywem galerii.
- Przeciągnij dolną krawędź numeru wiersza, aby dostosować wysokość tego pojedynczego wiersza.
  Podwójne kliknięcie lub Home przywraca automatyczną wysokość; StrzałkaGóra/Dół dostosowuje ją i
  Escape anuluje aktywne przeciąganie. Pozostałe wiersze i siatki zachowują swoje własne wysokości.
- Otwórz Kod, aby porównać krótkie `main`, strukturę kolumny i paski.

## Przeczytaj kod

`frameGrid(...)` zwraca zwykłą ramkę. `frame.grid.struct()` deklaruje kolumny; `frame.top` i `frame.bottom` zawierają `menu(presentation='bar')`. Grupy, odstępy i routing poleceń to te same mechanizmy co pozostałe lekcje paska narzędzi.

### Gdzie trafia każde słowo kluczowe

`frameGrid` otrzymuje słowa kluczowe dwóch elementów i kieruje nimi według listy:

- Niezawierające prefiksu słowo kluczowe, które siatka deklaruje jako parametr, trafia do siatki:
  `storepath`, `rowMode`, `rowHeaders`, `rowResize` i `selfDragRows` tutaj.
- Każde inne słowo kluczowe trafia do ramki: `datapath`, `height`, `id`, `border` i
  pozostałe atrybuty stylu.
- `grid_<name>` wymusza dowolny atrybut na siatce i `frame_<name>` na ramce;
  prefiks jest usuwany. Ta strona używa `grid_id` dla identyfikatora siatki i
  `grid_selfsubscribe_updateFirst` aby zasubskrybować siatkę do dwóch poleceń;
  `frame_overflow` ustawia przepełnienie ramki.
- Dwukrotne nadanie tej samej nazwy, na przykład `rowHeaders` i `grid_rowHeaders`, jest
  błędem.

Lista podąża za zadeklarowanymi parametrami siatki, więc nowy parametr siatki jest trasowany bez zmiany `frameGrid`. To samo wywołanie ustawia siatkę, ramkę i polecenia bez osobnego `frame.grid.set_attr(...)`.

Sąsiednia `_data.tytx` zawiera dwanaście przykładowych zamówień jako atrybuty wierszy.
`rowMode='attributes'` czyni to jawnym. Kwoty są przykładowymi polami; `rowHeaders=True` generuje numery wierszy ze wspólnym stylem nagłówka i utrzymuje je w sekwencji po usunięciu. Mały program obsługi aktualizacji przelicza swoje przykładowe kwoty ręcznie; lekcja formuł pokazuje, jak kolumna je oblicza.

Struktura to zwykłe Data: `view_0.rows_0` przechowuje uporządkowane węzły komórek i
`info.columnsets` przechowuje definicje grup. Każda komórka zachowuje swoje `columnset`
odniesienie; zmiana rozmiaru zapisuje swoje `width`. Zagnieżdżona deklaracja Python jest zużywana przez setter danych do tej starszej reprezentacji. Nie ma osobnej tablicy zamówień, a zmiany są widoczne w galerii Inspector.

`rowResize=True` włącza te gesty. Wysokości ręczne należą do tej instancji siatki i resetują się po ponownym załadowaniu przykładu; współdzielone dane pozostają niezmienione.

Wartości wierszy nie są bezpośrednio edytowalne. Zaznaczenie, formuły i sumy mają własne lekcje; zamrożone kolumny i konfiguratory nie są częścią tego przykładu. Ponowne załadowanie przykładu przywraca jego przykładowe Data; przyciski nie zapisują się w bazie danych.


## Przeszukaj kolekcję

`frameGrid(searchOn=True, ...)` dodaje wspólną kontrolę wyszukiwania na górnym pasku. Wybierz **Wszystkie kolumny** lub jedną kolumnę z jego menu. Wyszukiwania tekstowe to wyrażenia regularne bez rozróżniania wielkości liter: spróbuj `lamp|desk` w Produkcie. Dla Ilości lub Ceny jednostkowej użyj porównania: `> 2`, `<= 100`, `= 4`, `! 0` (także `# 0` i `!= 0`). Punktacja liczbowa podąża za lokalizacją przeglądarki. Niekompletne wyrażenie pokazuje błąd i zachowuje ostatni zaakceptowany wynik.

Każdy widok kolekcji siatki ma własny filtr i porządkowanie. Sortowanie nadal ma zastosowanie do pełnej kolekcji; wyczyszczenie wyszukiwania przywraca wszystkie wiersze w ich bieżącym porządku logicznym. Przeciągnięcie wiersza zachowuje ukryte wiersze i czyści kryteria sortowania, tak jak robi to bez filtra. Zmiana pasującej wartości w Data może dodać lub usunąć ten wiersz z widocznego wyniku. Filtrowanie nie usuwa ani nie kopiuje rekordów ani nie zapisuje metadanych porządkowania w biznesowej Bag.

W przypadku ograniczonego menu użyj `searchOn='Product:product,Quantity:quantity'`; starsze `searchOn='*LRN'` wybiera kolumny numeryczne. Kolumny daty używają porównań takich jak `>= 28/10/2026` w locale'u włoskiego. Pełne pole wyszukiwania można wyczyścić przyciskiem czyszczenia lub klawiszem Escape.

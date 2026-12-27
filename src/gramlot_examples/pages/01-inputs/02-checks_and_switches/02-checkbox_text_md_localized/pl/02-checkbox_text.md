# checkBoxText

Wybierz kilka wartości, zachowując ich **kody** w Data i wyświetlając ich
**opisy**. Trzy groupBoxes dzielą Inline, Popup i Hierarchy. Pojedynczy parent ogranicza stronę do `34rem`ze spacją między grupami; zmniejsza się na wąskich ekranach. Grupy organizują kontrolki bez wprowadzania nowej ścieżki Data, więc dwie kontrolki miasta nadal współdzielą tę samą wartość.

Sąsiadujący `02-checkbox_text_data.tytx` dostarcza początkowe kody miast i pusty Bag opcji; `main` deklaruje tylko kontrolki i zdalne ładowanie.

## Inline

Pierwsza kontrolka pomija `popup`: jej domyślną wartością jest `False`. Widoczne są tylko pola wyboru, bez pola tekstowego ani szewronu. Kompaktowy Columns comboBox oferuje 1, 2 lub 3; `columns="^columns"` obserwuje wybór i `cols="==Number(columns)"` konwertuje tekst na liczbę całkowitą wymaganą przez układ. Opcjonalna kontrolka Read only wiąże `readonly` we wszystkich trzech przykładach.

## Popup i edytowalne opisy

Druga kontrolka używa `popup=True`. Zintegrowany szewron otwiera te same opcje. Obie kontrolki miasta wiążą `value="^cities"`więc zmiana jednej natychmiast aktualizuje drugą. Element `code` poniżej wyświetla rzeczywistą wartość Data.

`MI:Milano` łączy kod z opisem. Początkowe Data `MI,TO,CO` dlatego czyta
`Milano,Torino,Como`. Dołącz `,pa`wybierz Pavia lub dokończ pisanie, i naciśnij Enter: Data staje się `MI,TO,CO,PV`. Usuń opis, aby usunąć jego kod. Wyczyść tekst lub odznacz każde miasto dla wartości null. Zaznaczenia są zatwierdzane natychmiast; tekst jest zatwierdzany na Enter lub gdy opuszczasz pole. Escape odrzuca niedokończoną edycję.

Nieznane lub niejednoznaczne opisy pozostają brudnopisy w Source, nie zmieniają Data i uniemożliwiają zaakceptowanie formularza. Dopasowanie ignoruje wielkość liter. Użyj pól wyboru dla zduplikowanych podpisów lub podpisów zawierających przecinki. `_dv_displayedValue` na węźle wartości przechowuje rozwiązane opisy; to nie jest przechowywany wybór.

## Hierarchy

`hierarchical=True` ponownie wykorzystuje drzewo pól wyboru Gramlot na oryginalnym Bag. Ten przykład jest inline; dodaj `popup=True` aby umieścić to samo drzewo w popup. Zaznacz **instrukcję** i rozwiń ją: jej dzieci podążają za zaznaczeniem, natomiast **naprawiono** pozostaje zaznaczone i nie można go edytować. `checkChildren=True` jest domyślne.

`dataRemote` ładuje Bag opcji przez mały punkt końcowy. Punkt końcowy buduje hierarchię i deklaruje wyłączony węzeł; żaden kod sprawdzania aplikacji nie jest potrzebny. Wartość zawiera ścieżki takie jak `manual.guide`. Użyj `identifier="code"`
dla jawnych kodów na każdym węźle i `labelAttribute="caption"` dla podpisów. Kody w niezaładowanych gałęziach są rozpoznawane po załadowaniu. Wpisywanie nie ładuje całej hierarchii. Patrz **Wybory hierarchiczne** na przykład z leniwymi elementami podrzędnymi.

## Zdalne listy płaskie

Dla płaskich wyborów z bazy danych użyj `dbtable` lub punktu końcowego `method` zamiast `values`. Załadowana zostaje pełna lista uprawniona, uwzględniając każdy skonfigurowany warunek. Zobacz przykład pola wyboru bazy danych; hierarchiczne Bags nadal używają `dataRemote`.

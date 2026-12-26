# Regiony ramki i polecenia

`framePane` ponownie wykorzystuje `borderContainer` układ i udostępnia `top`, `bottom`, `left`,
`right`, i `center`. Pierwszy dostęp tworzy jeden rzeczywisty `contentPane` węzeł Source; dalsze dostępy go zwracają. Nieużywany region nie zajmuje miejsca. Regiony akceptują zwyczajną zawartość i nie tworzą automatycznie menu.

| Region | Przykładowa zawartość |
| --- | --- |
| top | Dwa niezależne paski poziome, ułożone pionowo |
| left | Dwa paski pionowe w sąsiednich kolumnach |
| right | Zwyczajna zawartość wyjaśniająca |
| bottom | Kolejny pasek poziomy |
| center | Odbiorca dokumentu i zagnieżdżona ramka |

```python
frame = root.framePane(height="520px")
frame.top.menu(presentation="bar").menuline("documenti:save")
editor = frame.center.contentPane(
    frameTarget=True, node_label="editor", selfsubscribe_save="receive")
```

Dokładnie jeden centralny węzeł zawartości jest oznaczony `frameTarget=True`. Polecenie szuka najbliższej ramki i publikuje do tego węzła. Brakujący lub zduplikowany odbiorca uniemożliwia wysyłkę z diagnostyką; nie ma powrotu do ramki zewnętrznej.

Kliknij Top, Left lub Bottom i porównaj wyświetlanego nadawcę i cel. Następnie kliknij Inner Save: zmienia się tylko wynik wewnętrzny. Odbiorca zewnętrzny pozostaje odrębny, choć zawiera zagnieżdżoną ramkę. Shift+klik zmienia przechwycony modyfikator.

Wiadomość lokalna ma dokładnie pięć pól: `sender`, `target`, `command`,
`parameters`, i `modifiers`. Nadawca i cel to aktywne węzły Source; parametry i modyfikatory są przechwytywane przy aktywacji. Żadne wyszukiwanie DOM ani globalna magistrala komunikatów strony nie są dodawane przez przykład. Paski tytułów okien, przeciąganie, zmiana rozmiaru i modalność należą do późniejszego przyrostu okna dialogowego/pływającego, a nie do tej umowy ramki.

## Przeczytaj kompozycję

`main` deklaruje ramkę zewnętrzną i jej centralnego odbiorę. `region_tools` wypełnia regiony otaczające; `nested_frame` daje swoim wewnętrznym poleceniom osobnego odbiorę. Porównaj zgłoszony cel po kliknięciu polecenia zewnętrznego, a następnie Inner Save.

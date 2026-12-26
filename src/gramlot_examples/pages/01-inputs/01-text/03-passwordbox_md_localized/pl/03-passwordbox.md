# Pola hasła

**Spróbuj tego:** Wpisz wymyślone hasło w jedno pole. Drugie je odzwierciedla, podczas gdy oba maskują tekst; to przykład wiązania danych, a nie formularz logowania.

Dwa pola hasła współdzielą przykładową wartość. Przeglądarka maskuje znaki; zmiana dowolnego pola aktualizuje drugie.

**Zastosowania:** kolekcji wejściowej 0.3, współdzielonego labelbox, Source, Data i wiązań. Brak wywołań punktu końcowego, magazynów lub silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

`passwordbox` otacza natywne pole wejścia hasła. Maskowanie zmienia jego wyświetlanie, a nie wartość w Data: ta lekcja wykorzystuje próbkę, a inspektor może ją odczytać. Ma takie samo zachowanie ciągu, edycji na żywo i labelbox co `textbox`.

Wszystkie kontrolki używają `lbl`, `lbl_position` (TL domyślnie; wskaźnik sprawia, że następuje Data) i współdzielone `lbl_`/`box_` prefiksy stylu. Wyłącz kontrolki, aby porównać ich wspólne zachowanie. Warianty układu etykiet znajdują się w Ustawieniach (⚙) w stopce galerii.

**Przykładowe dane:** `03-passwordbox_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan interfejsu; wiązania obsługują późniejsze edycje.

</details>

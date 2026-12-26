# Wybierz i powiąż kolor

**Spróbuj:** Wybierz kolor i porównaj oba selektory z próbką. Wszystkie trzy pokazują tę samą wartość koloru.

Wybierz kolor w jednym z selectorów. Oba formanty i próbka podążają za tą samą wartością Data.

**Używa:** kolekcji wejściowej 0.3, współdzielonego pola etykiety, Source, Data i powiązań. Brak wywołań punktów końcowych, magazynów lub silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

`colorpicker` używa natywnego dialogu kolorów przeglądarki i `#rrggbb` ciągu. Tryb na żywo wykorzystuje zdarzenia wejściowe dostarczane przez przeglądarkę; w przeciwnym razie wartość zostaje potwierdzona przy zmianie. Próbka używa zwykłego powiązania stylu Source. Wygląd dialogu może się różnić między przeglądarkami.

Wszystkie formanty używają `lbl`, `lbl_position` (domyślnie TL; wskaźnik sprawia, że podążają za Data) i współdzielonego `lbl_`/`box_` prefiksy stylów. Wyłącz formanty, aby porównać ich wspólne zachowanie. Warianty układu etykiet znajdują się w Ustawienia (⚙) w stopce galerii.

</details>

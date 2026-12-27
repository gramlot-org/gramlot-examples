# Pola tekstowe wieloliniowe

**Spróbuj tego:** Edytuj dowolną notatkę. Oba pola wieloliniowe udostępniają ten sam tekst; Opcje pozwalają porównać edycję na żywo z aktualizacjami po opuszczeniu pola.

Dwa pola wieloliniowe udostępniają jedną notatkę. Przełącz edycję na żywo lub wyłącz kontrolki, zachowując tekst i zaznaczenie.

**Wykorzystuje:** kolekcję wejściową 0.3, współdzielone labelbox, Source, Data oraz bindings. Brak wywołań punktu końcowego, magazynów ani silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

`textBoxArea` opakowuje natywny textarea; `rows` i `cols` ustawiają jego widoczny rozmiar. Po wyłączeniu edycji na żywo opuść pole, aby zatwierdzić. Po włączeniu drugie pole śledzi każdą edycję. Natywny `textarea` pozostaje dostępny w wcześniejszych lekcjach HTML.

Wszystkie kontrolki wykorzystują `lbl`, `lbl_position` (domyślnie TL; wskaźnik sprawia, że następuje Data) oraz wspólny `lbl_`/`box_` prefiks stylu. Wyłącz kontrolki, aby porównać ich wspólne zachowanie. Warianty układu etykiet znajdują się w Ustawieniach (⚙) w stopce galerii.

**Przykładowe dane:** `02-text_box_area_data.tytx` dostarczają początkowy Bag w Pythonie i JavaScripcie. Domyślne interfejsy inicjują stan UI; bindings obsługują późniejsze edycje.

</details>

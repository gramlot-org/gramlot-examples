# Łączenie tekstu swobodnego i sugestii

**Spróbuj tego:** Wybierz sugerowane miasto, a następnie wprowadź miasto spoza listy. Oba są akceptowane: sugestie wspierają tekst swobodny zamiast go ograniczać.

Wybierz sugerowane miasto lub wprowadź inne. Dwa pola mają ten sam tekst; sugestie nie ograniczają tego, co możesz napisać.

**Wykorzystuje:** kolekcję 0.3 input, labelbox, wiązania Source i Data. Bez endpointów ani silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

Typ `Pa` i wybierz **Paryż** z sugestii. Następnie wpisz miasto nieobecne na liście i naciśnij Enter lub opuść pole: nowy tekst jest akceptowany i pojawia się w obu kontrolkach.

```python
fields.comboBox(value="^choice", values="Rome,Paris,Berlin", lbl="City")
```

`comboBox` przechowuje tekst, w tym podpis wybranej sugestii. Porównaj **Filtrujący select**, który akceptuje tylko wymienione wybory i przechowuje ich kody. Jeśli `values` zawiera `code:Caption` pary, comboBox nadal przechowuje podpis, a nie kod.

Strzałka otwiera wszystkie sugestie. Górą/Dołem przesuwa podświetlenie; Enter lub klik je wybiera. Escape anuluje niezatwierdzony szkic. Pusty tekst zapisuje pusty ciąg; nietknięty początkowy null pozostaje null. `live=True` umożliwia aktualizacje tekstu podczas pisania, poprzez to samo wiązanie i obsługę IME co textbox.

`values`, `lbl_position` i readonly mogą następować po wskaźnikach Data. Zmiana etykiety zachowuje dane wejściowe i kursor. Karty i pola pozostają kompaktowe, używając wspólnego `lbl_` i `box_` umowy stylu.

**Przykładowe dane:** `05-combo_box_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan interfejsu; wiązania obsługują późniejsze edycje.

</details>

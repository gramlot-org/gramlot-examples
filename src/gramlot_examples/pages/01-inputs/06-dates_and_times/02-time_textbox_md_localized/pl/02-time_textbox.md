# Pola czasu

**Spróbuj tego:** Zmień godziny i minuty, a następnie opuść pole. Porównaj drugi widok; zapisana wartość to czas cywilny, nie znacznik czasu.

Edytuj czas cywilny z godzinami, minutami i opcjonalnymi sekundami. Oba pola zachowują tę samą wpisaną wartość.

**Używa:** kolekcji 0.3 input, labelbox, typed Data, ustawień regionalnych strony i formatowania Gramlot. Bez wywołań punktów końcowych ani silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

Typ `14:35`, `14:35:20` lub `14:35:20.125`. Edycja używa zegara 24-godzinnego; wyświetlanie używa ustawień regionalnych strony i `format` (`short` lub `medium`). Krótki wyświetlacz może ukryć sekundy, ale nie usuwa ich z Data. Zaznacz pole, aby ponownie zobaczyć pełny czas.

Python zaczyna się od `datetime.time`; TYTX `H` zawiera czas cywilny, reprezentowany w JavaScript w 1970-01-01 UTC. Nie jest stosowane żadne przesunięcie strefy czasowej. Północ to prawidłowa wartość; puste pole zapisuje null. `25:00` pozostaje jako nieprawidłowy szkic bez nadpisywania Data. Wpisanie lub opuszczenie pola zatwierdza; Escape anuluje. Obsługiwana jest precyzja milisekund; ten edytor nie zawiera wyskakującego selektora czasu.

Ustaw pola jako tylko do odczytu; spróbuj wariantów układu etykiet z Ustawień (⚙) w stopce galerii. Oba formanty zachowują udostępnioną umowę labelbox (`lbl_` i `box_`). Karty pozostają w granicach 24rem.

**Przykładowe dane:** `02-time_textbox_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjalizują stan interfejsu; powiązania obsługują późniejsze edycje.

</details>

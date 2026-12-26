# Pola dat

**Spróbuj:** Wpisz domani i opuść pole. Porównaj długi i krótki włoski format dat: reprezentują tę samą datę cywilną.

Wpisz datę kalendarzową lub słowo takie jak oggi lub domani. Dwa pola dzielą jedną datę cywilną.

**Zastosowania:** kolekcji wejściowej 0.3, labelbox, typizowanego Data, ustawień lokalnych strony i formatowania Gramlot. Bez wywołań punktów końcowych ani aparatu walidacji.

<details>
<summary>Więcej szczegółów</summary>

Ustawienia lokalne strony to `it-IT`. Skoncentruj się na polu, aby edytować jego krótką datę; opuść je, aby zobaczyć jego wybraną `format`. Spróbuj `18/10/2026`, `oggi` i `domani`. Słowa takie jak `ieri`, `oggi` i `domani` są względne do dzisiaj w przeglądarce, niezależnie od daty już zawartej w polu. Jawny `workdate="YYYY-MM-DD"` można użyć, gdy aplikacja celowo potrzebuje innego dnia odniesienia.

Wartość Data to Python `date`transportowana jako TYTX `D`; JavaScript reprezentuje ją jako Date w UTC o północy. Pozostaje datą cywilną, niezależną od strefy czasowej strony. `31/02/2026` jest nieprawidłowy i nie zmienia Data. Wyrażenia okresowe są odrzucane: to pole edytuje jedną pełną datę. Wyczyszczenie zapisuje null; Escape anuluje szkic. Kontrolka to przede wszystkim edytor tekstu; wyskakujące okno kalendarza pierwszego pola jest opisane poniżej.

Ustaw pola jako tylko do odczytu; spróbuj wariantów układu etykiet z Ustawień (⚙) w stopce galerii. Obie kontrolki zachowują umowę współdzielonego labelbox (`lbl_` i `box_`). Karty pozostają w ramach 24rem.

**Przykładowe dane:** `01-date_textbox_data.tytx` dostarczają początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan UI; bindingi obsługują późniejsze edycje.

</details>

Pierwsze pole otwiera również kalendarz (Alt+Down lub jego przycisk). Drugie używa `calendar=False` aby zachować tylko edycję tekstu. Zobacz **Kalendarz dat** dla widoku samodzielnego i powiązania współdzielonego.

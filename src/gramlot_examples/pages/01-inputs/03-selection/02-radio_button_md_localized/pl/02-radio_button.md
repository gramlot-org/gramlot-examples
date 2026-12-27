# Indywidualne przyciski radiowe

**Spróbuj:** Wybierz Standard, Express i Odbiór w kolejności. Ich wartości logiczne są wzajemnie się wykluczające w ramach jednej grupy; niezależny wybór należy do innej grupy.

Każdy przycisk radiowy wiąże swoją własną wartość logiczną. Wspólna grupa sprawia, że wybory się wykluczają; oddzielna grupa pozostaje niezależna.

**Zastosowania:** kolekcji wejściowej 0.3, współdzielonego pola etykiety, Source, Data i bindingów. Bez wywołań punktów końcowych, magazynów ani silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

`radioButton` używa jednej wartości logicznej na formant; `group` nazwie wyłączną grupę w bieżącym formularzu Source (lub stronie). Wybranie Express zapisuje `express=True` i czyści wybrany element równorzędny. Użyj klawiszy strzałek do poruszania się między opcjami lub kliknij podpisy. Porównaj w03: `radioButtonText` przechowuje jeden wybrany kod zamiast tego. To są dwa różne umowy dotyczące wartości.

Wszystkie formanty używają `lbl`, `lbl_position` (TL domyślnie; wskaźnik sprawia, że następuje Data) i współdzielone `lbl_`/`box_` prefiksy stylu. Wyłącz formanty, aby porównać ich wspólne zachowanie. Warianty układu etykiet znajdują się w Ustawieniach (⚙) w stopce galerii.

**Przykładowe dane:** `02-radio_button_data.tytx` dostarcza inicjalny Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan interfejsu użytkownika; bindingi obsługują późniejsze edycje.

</details>

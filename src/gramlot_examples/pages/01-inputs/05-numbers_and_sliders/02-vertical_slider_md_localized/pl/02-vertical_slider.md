# Suwak pionowy

**Spróbuj:** Przesuń suwak pionowy od dołu do góry. Suwak poziomy i wskaźnik numeryczny podążają za tą samą wartością od 0 do 100.

Suwaki pionowy i poziomy mają ten sam poziom. Minimum suwaka pionowego znajduje się u dołu, a maksimum u góry.

**Użytkownika:** kolekcja wejściowa 0.3, wspólne pole etykiety, Source, Data i bindingi. Brak wywołań punktów końcowych, magazynów ani silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

`verticalSlider` dzieli kontrakt numeryczny i edycji z `horizontalSlider`. Standardowy tryb pisania CSS nadaje natywnemu zakresowi orientację pionową; wartość wzrasta w górę. Spróbuj ArrowUp i ArrowDown, a następnie przesuń etykietę. Home/End podążają za zachowaniem natywnego trybu pisania przeglądarki: WebKit i Chromium mogą wybierać przeciwne punkty końcowe. Towarzyszący suwak poziomy pokazuje, że orientacja nie zmienia wartości Data.

Wszystkie elementy sterowania używają `lbl`, `lbl_position` (TL domyślnie; wskaźnik powoduje, że podąża za Data) i wspólnymi `lbl_`/`box_` prefiksy stylów. Wyłącz elementy sterowania, aby porównać ich wspólne zachowanie. Warianty układu etykiet znajdują się w Ustawieniach (⚙) w stopce galerii.

</details>

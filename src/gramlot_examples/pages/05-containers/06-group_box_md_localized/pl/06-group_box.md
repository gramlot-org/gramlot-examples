# groupBox: grupuj pola i kopiuj Data

**Spróbuj tego:** Edytuj klienta, a następnie użyj polecenia kopiowania grupy. Kopiowany jest tylko ten ścieżka danych; notatka w innej grupie jest wykluczona. TYTX zachowuje typy.

Pogrupuj dane klienta pod nagłówkiem. Skopiuj TYTX z jego typami lub wybierz zwykły JSON z menu kopiowania.

**Używa:** kolekcji 0.3 inputs i layout, labelbox oraz powiązań Source/Data. Brak bazy danych, usługi zapisywania formularza lub punktów końcowych.

<details>
<summary>Więcej szczegółów</summary>

`groupBox` dostarcza nagłówek wokół slotowanych dzieci Source. `lbl_variant="underline"` zapewnia lżejszy nagłówek. `copy=True` odczytuje bieżący Bag w jawnym punkcie grupy `datapath`, w tym zagnieżdżone dane. Domyślny tekst schowka to TYTX, zachowujący obsługiwane typy i atrybuty węzłów. Wybór JSON w menu używa wartości Bag jako zwykłego obiektu; pomija atrybuty węzłów i może tracić rozróżnienia typów. Nie kopiuje renderowanego tekstu, odrzuconych szkiców ani niepowiązanego Data. Przeglądarka musi zezwalać na pisanie do schowka; odrzucona operacja jest zgłaszana obok akcji kopiowania bez zmiany Data.

**Przykładowe dane:** `06-group_box_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScripcie. Domyślne interfejsy inicjalizują stan interfejsu; powiązania obsługują później edycje.

</details>

## Nagłówek do wyboru

Otwórz mały chevron obok **Notatka wewnętrzna** i wybierz **Notatka publiczna**. `lbl_values` dostarcza `code:Caption` opcje; `lbl_value="^other.kind"` odczytuje i zapisuje kod w Data. Nagłówek wyświetla jego tytuł. Notatka i jej widget pozostają niezmienione: wybranie nagłówka nie zastępuje zawartości. To samo menu Labelbox działa na zwykłych komponentach HTML i input. Zwykły `lbl` pozostaje etykietą stałą.

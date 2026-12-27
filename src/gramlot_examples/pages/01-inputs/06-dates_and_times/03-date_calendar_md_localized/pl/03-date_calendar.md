# Kalendarze wbudowane i wyskakujące

**Spróbuj tego:** Wybierz dzień w kalendarzu wbudowanym, a następnie otwórz kalendarz wyskakujący. Oba kalendarze i pole tekstowe śledzą tę samą datę.

Wybierz dzień lub wpisz datę. Kalendarz wbudowany, okno wyskakujące i pole tylko tekstowe udostępniają tę samą wartość Data. Dowiedz się, kiedy używać kalendarza obok strony lub wewnątrz pola daty.

**Używa:** kolekcji 0.3 input, labelbox i powiązań Data z typami. Brak punktów końcowych, magazynów ani silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

```python
fields.dateTextBox(value="^date", lbl="With popup")
fields.dateTextBox(value="^date", lbl="Text only", calendar=False)
fields.dateCalendar(value="^date", lbl="Choose a day")
```

`dateTextBox` ma przycisk kalendarza domyślnie (`calendar=True`). `dateCalendar` wyświetla ten sam kalendarz bezpośrednio na stronie. Wszystkie trzy deklaracje używają tego samego wskaźnika: wybór lub wpisanie daty aktualizuje każdy widok. Data zawiera datę cywilną (`D`), nigdy sformatowany napis. **Wyczyść** zapisuje null; **Dzisiaj** i wejście w języku naturalnym używają dzisiejszej lokalnej daty w przeglądarce. Początkowa przykładowa wartość nie ustawia dnia odniesienia. Aplikacja może jawnie zapewnić `workdate` gdy zamierzona jest inna data robocza.

Użyj strzałek do przeglądania miesięcy. W siatce dni klawisze strzałek przesuwają się o dzień/tydzień, Home/End przesuwają się do poniedziałku/niedzieli, PageUp/PageDown zmieniają miesiąc, a Enter lub Space wybierają. Nawigacja nie zmienia Data. Alt+Down otwiera kalendarz pola tekstowego; Escape go zamyka i zwraca fokus do pola. Wybór z okna wyskakującego zatwierdza datę natychmiast. Nieprawidłowy tekst pozostaje szkicem do czasu poprawy lub anulowania.

Kalendarz ma tygodnie od poniedziałku; napisy miesiąca/dnia zależą od ustawień regionalnych strony (`it-IT` tutaj). **Tylko do odczytu** blokuje wszystkie trzy kontrolki. Użyj Ustawień (⚙) w stopce galerii, aby porównać położenia etykiet. Kalendarz udostępnia `lbl_position`, `lbl_` i `box_` umowę pozostałych wejść. Karty mieszczą się w 24rem, a pola tekstowe w 14rem.

**Przykładowe dane:** `03-date_calendar_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScript. Domyślne ustawienia interfejsu inicjalizują stan interfejsu użytkownika; powiązania obsługują późniejsze edycje.

</details>

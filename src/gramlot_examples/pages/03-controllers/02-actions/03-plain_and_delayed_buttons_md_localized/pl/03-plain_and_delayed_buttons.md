# Akcje opóźnione

**Spróbuj tego:** Kliknij przycisk opóźniony kilka razy szybko, a następnie czekaj. Porównaj jego pojedyncze zgrupowane wykonanie z akcją natychmiastową i resetem formularza natywnego.

Zresetuj zwykły formularz HTML, a następnie porównaj tę samą akcję Gramlot z opóźnieniem i bez opóźnienia. Kilka szybkich kliknięć staje się jednym wykonaniem, a rozmiar grupy jest wyświetlany poniżej.

**Zastosowania:** Akcje i kontrolery Source, Data i button; dodania z core 0.2.19: `html_button` i button `_delay`. Brak Web Components ani wywołań endpoint. Poprzednie lekcje zachowują swój oryginalny zakres wydania.

**Spróbuj:** edytuj wartość Native i naciśnij reset Native. Kliknij Immediate action dwa razy: Executions zwiększa się dwa razy. Kliknij Delayed action trzy razy szybko: po 600 ms od ostatniego kliknięcia, Executions zwiększa się raz, a Clicks pokazuje 3. Nowa grupa zaczyna się od nowa od 1. Delayed controller robi to samo z nazwaną metodą. Delayed confirmation otwiera jedno pytanie po grupie; Cancel nie uruchamia akcji.

<details>
<summary>Więcej szczegółów</summary>

`html_button` renderuje natywny `<button>` bez niejawnego typu lub mechanizmu kliknięcia Gramlot. Tutaj `type="reset"` pozwala przeglądarce zresetować nieograniczone pole. Użyj `type="button"` dla zwykłego przycisku, który nie może wysłać formularza; explicite zdarzenia używają `connect_onclick`. `action`, `ask`, `fire` i `_delay` należą do `button`, nie `html_button`.

Zarówno przyciski natychmiastowe, jak i opóźnione renderują się jako `<button>`. Przykład opóźniony dodaje tylko `_delay=600`; akcja pozostaje taka sama. Każde kliknięcie restartuje timer. Ostatnie zdarzenie dostarcza modyfikatory, a akcja opóźniona odczytuje swoje argumenty, gdy się uruchamia. `_counter` to liczba grup; zagnieżdżony kontroler otrzymuje ją jako `button_counter`. Bez opóźnienia, istniejący licznik liczy całe istnienie przycisku.

Kontener może dostarczyć dziedziczony `_delay`; explicit zero na przycisku czyni go natychmiastowym. Opóźnienie przycisku poprzedza akcję, ask, fire i zagnieżdżonego providera. Własny `_delay` oddzielnie opóźnia Data/subscription triggers. Explicite listenery natywnych zdarzeń nadal działają na każde kliknięcie. Usunięcie przycisku lub zamknięcie jego strony anuluje oczekujące prace. Stara legacy ochrona 200 ms dla natychmiastowych kliknięć nie jest wprowadzana.

**Ćwiczenie:** zmień tylko `_delay` z 600 na 1200. **Wynik:** ostatnie kliknięcie opóźnia tę samą akcję o 1,2 sekundy; akcja i jej logika liczenia się nie zmieniają.

**Przykładowe dane:** `03-plain_and_delayed_buttons_data.tytx` dostarcza początkową Bag w Python i JavaScript. Domyślne interfejsy inicjują stan interfejsu użytkownika; wiązania obsługują później edycje.

</details>

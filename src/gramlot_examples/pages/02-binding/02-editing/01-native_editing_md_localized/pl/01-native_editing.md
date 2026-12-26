# Edytuj udostępniane Data z polami natywnymi

**Spróbuj tego:** Edytuj pole, a następnie je opuść. Porównaj zaakceptowane Data poniżej; włącz edycję na żywo, aby zobaczyć aktualizacje podczas pisania.

Formularz wyświetla Data zapisane przez każdą kontrolę. Przełącz **na żywo** włącz i wyłącz: dowiesz się, kiedy wpisywanie aktualizuje Data i czy każda kontrola zapisuje tekst, liczbę czy listę.

**Używa:** Source, Data, wskaźniki i wiązanie natywne. Brak wywołań punktu końcowego.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Obserwuj, kiedy kontrola zapisuje Data i jaki typ zapisuje.

**Przed tą lekcją:** [e06 · Formularz](../../00-html_svg/02-native_controls/01-forms.md), [b01 · Wskaźniki](../01-paths_and_updates/01-pointers.md).

## Przeczytaj stronę

Text i textarea zapisują ciągi znaków; number/range zapisują liczby lub null dla pustej wartości; daty zachowują swoją reprezentację tekstową. Pojedynczy select zapisuje jedną wartość, wielokrotny select zapisuje listę. Kontrola checkbox `live` dla pozostałych pól.

```python
form.input(type=kind, value=f"^.{key}", live="^.live", id=key)
```

Wartości po prawej stronie odczytują te same ścieżki. Brak procedury obsługi input-scraping aplikacji.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i jakakolwiek Logic wykonują się w przeglądarce; ciągi znaków Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Gdy opcja live jest unchecked, wpisz w Text bez go opuszczania: wyświetlanie Data pozostaje „Edit me“. Opuść pole: aktualizuje się.
2. Zaznacz live i wpisz ponownie: wyświetlanie podąża za każdym zdarzeniem input.
3. Wybierz rozmiar L i zmień Topics: Data przechowuje wartość i listę odpowiednio.

## Zmień to i sprawdź siebie

Wyczyść Number podczas gdy live jest włączone, a następnie wpisz 7.

**Odpowiedź:** pusta kontrola zapisuje null (jej wyświetlanie jest puste), następnie numerycznie 7. Nie zapisuje ciągu znaków `"null"` ani `"7"`. Data jest wciąż ciągiem znaków daty; edycja nie zmienia jej w datetime Python.

## Ten sam przykład na różnych etapach

W e06 przeglądarka edytuje tylko natywne wartości kontrolek. Tutaj `value="^.text"` plus przykładowy towarzysz Data zamienia wartość dosłowną i łączy edycję ze stanem aplikacji. Lustrzane wyświetlanie wymaga tylko innego wskaźnika; nie wprowadza się żadnej procedury kopiowania dla każdej kontrolki.

## Ograniczenia i następny krok

Użyj `change`/opuszczenia pola dla nieaktywnej próby; nie polegaj na tym, że Enter ma identyczne zachowanie w każdej natywnej kontrolce. Walidacja przeglądarki i prezentacja selektora różnią się.

Kontynuuj z [b05 · Checkbox i radio](02-checkbox_radio.md). Przewodnik [wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) wyjaśnia pełną umowę.

**Przykładowe dane:** `01-native_editing_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjalizują stan interfejsu użytkownika; powiązania obsługują późniejsze edycje.

</details>

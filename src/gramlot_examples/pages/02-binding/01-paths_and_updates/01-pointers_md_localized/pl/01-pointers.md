# Ścieżki wiązań

**Spróbuj tego:** Porównaj tę samą wartość za pomocą ścieżki bezwzględnej, ścieżki względnej i zakotwiczenia. Edytuj pole i obserwuj, jak zmieniają się tylko widoki powiązane z tą ścieżką.

Pola i tekst udostępniają te same wartości. Edytuj pole i zobacz, który tekst go następuje. Dowiesz się różnicy między `^` (kontynuuj obserwowanie) i `=` (czytaj bez subskrypcji) oraz jak ścieżka Data lokalizuje wartość.

**Używa:** Source, Data, wskaźników i natywnego wiązania. Brak wywołań punktu końcowego.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Rozwiązuj ścieżki Data i przewiduj, który tekst następuje po edycji.

**Przed tą lekcją:** [e01 · Hello World](../../00-html_svg/01-html_basics/01-hello_world.md), [e06 · Formularze](../../00-html_svg/02-native_controls/01-forms.md).

## Przeczytaj stronę

`^` czyta i subskrybuje; `=` czyta bez subskrypcji. `datapath="settings"` tworzy `.caption` względnie do `settings`. Towarzyszący o tej samej nazwie `_data.tytx` inicjalizuje przykładowe Data przed pierwszym wyświetleniem.

```python
settings.textbox(lbl="Caption", value="^.caption", id="caption-field")
settings.p("=.caption", id="first-caption")
```

Nagłówek używa bezwzględnego `^settings.caption`. `#settings.caption` używa kontekstu węzła Source z `nodeId="settings"`; `#FORM.name` używa najbliższego kontekstu formularza. `.name?role` czyta Data **atrybut**, nie atrybut DOM.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i wszelka Logic wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Początkowo spodziewaj się „Wskaźniki“, Ada Lovelace i Matematyk.
2. Wpisz „Mój napis“ i **opuść pole**: nagłówek i odniesienie symboliczne zmieniają się, ale `=` akapit nadal mówi „Wskaźniki“.
3. Zmień rolę na Pisarz i opuść pole: wyświetlanie roli się zmienia; imię osoby nie.

## Zmień to i sprawdź się

Zmień tylko akapit z `"=.caption"` na `"^.caption"` i przeładuj; edytuj napis ponownie.

**Odpowiedź:** teraz i to następuje. Zmiana jednego znaku dodaje subskrypcję, nie kolejny program obsługi zdarzeń. Argument `=` kontrolera jest inny: jest czytany przy każdym uruchomieniu kontrolera, bez wyzwalania tego uruchomienia.

## Ten sam przykład na różnych etapach

Wcześniej e01 renderował dosłowny nagłówek. Tutaj deklaracja to `pane.h1("^settings.caption")` plus zainicjalizowane Data. Po edycji nie jest potrzebne autorskie wyszukiwanie Source/`setValue` wskaźnik zapewnia tę połączenie. Stan początkowy i zachowanie w czasie wykonywania są teraz oddzielne.

## Zaawansowane: ta sama nazwa z różnych pochodzeń (0.2.0)

Dodana sekcja ma `_anchor` w kontekście Data `contexts`, a następnie dziecko z `.child`. Przeczytaj trzy akapity: lokalny `.name` czyta Inner; `#ANCHOR.name` czyta Outer. `^.#parent.name` zaczyna się od rozwiązanego lokalnego kontekstu Data `contexts.child`, anuluje jego ostatni segment i czyta Outer. `#parent` jest segmentem ścieżki Data, a nie wyszukiwaniem węzła Source. Prowadzący `^#parent.name` nie jest deklaracją użytą tutaj.

Zmień `contexts.name` na Outside w `01-pointers_data.tytx` i przeładuj. **Odpowiedź:** akapity zakotwiczenia i ścieżki rodzica zmieniają się; lokalne odczytanie pozostaje Inner. Teraz zmień `contexts.child.name`: zmienia się tylko lokalny akapit. `nodeId`, HTML `id`, i kontekst Data to odrębne tożsamości.

## Ograniczenia i następny krok

Dane wejściowe tutaj używają `change`, a nie na żywo naciśnięcia klawiszy. Nie poprzedzaj ścieżek Data przedrostkiem Source `main` . Sekcja zaawansowana odróżnia `#ANCHOR` od segmentu ścieżki Data `.#parent`; nie traktuj `#parent` jako identyfikatora węzła Source.

Kontynuuj z [b02 · Variable datapath](02-variable_datapath.md). Zobacz też [przewodnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) wyjaśnia pełną umowę.

**Przykładowe dane:** `01-pointers_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjalizują stan UI; wiązania obsługują późniejsze edycje.

</details>

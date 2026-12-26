# Atrybuty projektu i podgląd HTML

**Spróbuj tego:** Edytuj powiązaną wartość i porównaj jej tekst, atrybuty i podgląd HTML. Podgląd jest izolowany i nie wykonuje skryptów.

Jedna nazwa pojawia się w powitaniu i etykiecie z różnym formatowaniem. Dowiesz się, jak szablony i maski ponownie wykorzystują powiązaną wartość bez kopiowania tekstu. Później **0.2.3** sekcja wyświetla podgląd HTML w oddzielnej izolowanej ramce.

**Używa:** Powiązania danych, jawne szablony wskaźników i maski tekstowe; izolowane Data `srcdoc` tylko w późniejszej części (0.2.3).

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Ponownie wykorzystaj jedną wartość Data w tekście i atrybutach, a następnie rozróżnij tekst od izolowanego dokumentu HTML.

**Przed tą lekcją:** [b01 · Wskaźniki](../../02-binding/01-paths_and_updates/01-pointers.md), [b06 · Styl i widoczność](../../02-binding/03-presentation/01-style_and_visibility.md), [c04 · Wyrażenia wbudowane](../01-logic/04-inline_expressions.md).

## Przeczytaj stronę

Szablon odczytuje inny atrybut własnego węzła Source **po rozdzieleniu wskaźnika**:

```python
pane.div("Hover to read the title", customer="^.name",
         title="^.name:Customer: {customer}")
pane.p("^.name", mask="Hello, {}")
```

`:` otwiera szablon wskaźnika. `{customer}` odczytuje bieżący atrybut Source; `customer` pozostaje normalnym atrybutem rzutowanego DOM. Zwykły `${customer}` jest tekstem dosłownym. `mask` formatuje rzutowany tekst; nie włącza HTML. Obsługiwana składnia używa `{}`; starsze wersje używały `%s`.

Późniejsza sekcja używa `pane.iframe(srcdoc="^.html", ...)`. HTML dostarczony przez Data otrzymuje `sandbox=""`: jest to dokument izolowany, z zablokowanymi skryptami/formularzami/wyskakującymi oknami domyślnie. Zwykły `pane.p("^.html")` pokazałby dosłowny kod zamiast tego.

## Spróbuj i przewidź wynik

1. Początkowo powitanie to "Cześć, Ada"; najechaj na kartę i oczekuj tytułu "Klient: Ada".
2. Wpisz Grace: obaj następują po tej samej wartości Data. Sprawdź kartę: ma ona zarówno sformatowany `title` jak i rozdzielony `customer` atrybut.
3. Wyczyść Name: powitanie staje się puste; tytuł zachowuje swój autorski prefiks.
4. Zastąp Preview HTML wartością `<h2>Preview two</h2><p>Only this frame changes.</p>`. Nagłówek pojawia się wewnątrz ramki; zewnętrzna strona pozostaje niezmieniona. Sprawdź `sandbox` atrybutu iframe: jest obecny z pustą wartością.

## Zmień to i sprawdź się

Zmień maskę na `Welcome, {}` a tytuł na `^.name:Guest: {customer}`. Pozostaw wskaźnik Data bez zmian.

**Odpowiedź:** jedna edycja Name nadal aktualizuje oba miejsca przeznaczenia z różnym formatowaniem; nie jest potrzebny dodatkowy dostawca ani współdzielona sformatowana wartość Data.

Osobne ćwiczenie sprawdzania: przejdź nazwę tylko gniazda szablonu na `{missing}`, a następnie przeładuj. Oczekuj błędu brakującego atrybutu Source. Przywróć go. Użyj `:=` dla wyrażenia z typowanymi gniazdami; zwykły `${...}` tekst nie jest interpolowany ani wykorzystywany.

## Ten sam przykład na różnych etapach

e02 nauczył tekst literalny; b01 dodał wskaźnik. Etap 0.2.0 dodaje teraz prezentację wokół tej samej wartości bez kontrolera kopiującego ciągi do wielu wyjść. Sekcja 0.2.3 jest wyraźnie późniejsza: podgląd iframe nie jest zamiennikiem dla bezpiecznego tekstu literalnego, a piaskownica nie oznacza interfejsu API widżetu ani wstrzykiwania surowego HTML.

## Ograniczenia i następny krok

Szablony dotyczą atrybutów wizualnych, nie tekstu węzła ani deklaracji elementów danych. Statyczny f-string Pythona uruchamia się na hoście raz. Maska nigdy nie interpretuje HTML. Zachowaj domyślną pustą piaskownicę dla tego ćwiczenia; nie dodawaj uprawnień skryptów. Literal srcdoc przygotowany przez autora ma inną umowę. Odpowiedniki JavaScript używają tutaj cytowanego tekstu szablonu, a nie interpolacji backtick JS.

Kontynuuj z [c17 · Wymiana danych](../../04-rpc/03-data_exchange.md). Zobacz też [przewodnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-130) zawiera pełną umowę.

**Przykładowe dane:** `03-attribute_projection_data.tytx` dostarczają początkowy Bag w Pythonie i JavaScripcie. Domyślne interfejsy inicjują stan interfejsu; wiązania obsługują późniejsze edycje.

</details>

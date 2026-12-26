# Plac zabaw Live Source

**Spróbuj tego** — Dodaj element listy, zmień nagłówek i usuń animację. Obserwuj, jak zmienia się drzewo Source i renderowana strona.

Plac zabaw do dodawania, usuwania i zmieniania części uruchomionej strony, w tym małej animacji SVG. Dowiesz się, jak zmiany Source wpływają na ekran i jak kontroler z `_timing` uruchamia animację, która zatrzymuje się wraz z jej sekcją. Spróbuj tego po **Zdarzenia** i **Cykl życia**.

**Wykorzystuje** — Live Source, akcje menu i czasowy kontroler z współdzieloną logiką przeglądarki. Bez powiązania danych.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Rozdzielić zmiany live Source od reaktywności Data i dać kontrolerowi własny timer.

**Przed tą lekcją:** [e10 · Karty z ikonami](../00-html_svg/04-page_composition/01-cards_with_icons.md), [c07 · Zdarzenia](../03-controllers/03-events/01-events.md). 

## Przeczytaj stronę

W Pythonie i JavaScripcie każda akcja menu otrzymuje bezpośrednio węzeł Source. Na przykład `items` identyfikuje listę w tej instancji lekcji. `this.builder.wrapSource(items).li(...)` dodaje element potomny. Bag listy, `items.value`, wspiera `popNode` i `clear`. Pozostałe akcje aktualizują nagłówek z `setValue`, zmieniają okrąg z `setAttr` i usuwają sekcję ruchu z jej nadrzędnego Bag.

Kontroler `animate` i scena SVG mają wspólną sekcję nadrzędną. Kontroler znajduje `scene.ball` w Bag Source tej sekcji i aktualizuje jego `cx` co 50 ms. Usunięcie sekcji usuwa kontroler i jego timer. Python i JavaScript współdzielą tę samą logikę przeglądarki.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Powiązania, akcje i jakakolwiek Logic wykonują się w przeglądarce; ciągi Pythona zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewiduj wynik

1. Zacznij z dwoma elementami listy. Dodaj jeden: spodziewaj się trzech. Usuń ostatni: spodziewaj się dwóch. Wyczyść listę: spodziewaj się żadnych.
2. Zmień nagłówek: staje się on "Source jest żywy!". Zmień kolor kuli podczas gdy się porusza.
3. Usuń animację: cała sekcja ruchu znika i jej kontroler zatrzymuje się razem z nią. Przeładowanie przywraca oryginalną listę i animację.

## Zmień to i sprawdź się

Zmień `_timing` z `animate` kontrolera z 0,05 na 0,1 sekundy.

**Odpowiedź:** aktualizacje następują około dwa razy rzadziej; pozycja nadal zależy od czasu, który upłynął, więc ruch staje się mniej płynny, nie o połowę szybszy. Usunięcie sekcji nadal zatrzymuje timer bez kodu czyszczenia.

## Ten sam przykład na różnych etapach

W **0.2.0**, [b07 · Powiązane SVG](../02-binding/03-presentation/02-bound_svg.md) geometria podąża za Data (`r="^.radius"`), natomiast c02 dostarcza deklaratywne czasowanie dla kontrolera. Ta lekcja już wykorzystuje `_timing` dla powtarzającego się zadania: dostawca posiaduje timer i jego czyszczenie, więc strona nie ma kodu timera, konfiguracji ani czyszczenia. Animacja nadal zapisuje atrybuty Source; to nie jest binding.

## Ograniczenia i następny krok

Ten zaawansowany most wykorzystuje `_timing` kontroler i działania wbudowane, więc nie jest to czystym wykonalnym snapshootem 0.1.x, a działania wbudowane wymagają permisywnego profilu CSP. Brak trwałości Data ani synchronizacji z serwerem.

Kontynuuj z [b01 · Wskaźniki](../02-binding/01-paths_and_updates/01-pointers.md). Zobacz również [przewodnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) wyjaśnia pełną umowę.

</details>

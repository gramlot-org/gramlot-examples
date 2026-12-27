# Obsługuj zdarzenia przeglądarki i komponentów

**Spróbuj:** Kliknij chip, wpisz w pole i przesuń wskaźnik nad obszarem. Widoczne odczyty pokazują, które zdarzenie dotarło do każdego węzła Source.

Elementy deklarują, jak reagują na zdarzenia przeglądarki. Dowiesz się, gdzie zdarzenie jest obsługiwane i jak deklarujący węzeł Source aktualizuje Data.

**Zastosowania:** Data i wbudowane handlery zdarzeń. Nazwane grupy zdarzeń wymagają oddzielnego zasobu hosta Kajenn.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Śledź zadeklarowane zdarzenie do deklarującego węzła i jego zapisu do Data.

**Przed tą lekcją:** [c02 · Controller](../01-logic/02-controller.md), [c06 · Button controller](../02-actions/01-button_controller.md).

## Przeczytaj stronę

`connect_onclick` deklaruje listener będący własnością węzła Source. Wbudowany `this` to węzeł deklarujący, a `event.target` może być potomkiem. Sekcja zapisuje identyfikator klikniętego chipa; pisanie zapisuje długość i ostatni klawisz; najechanie zapisuje klasę.

Własny `event.target.value.length` jest używany tylko do wyjaśnienia ładunku tego zdarzenia, a nie do pobierania niezwiązanych kontrolek ani tworzenia równoległego stanu formularza. Normalny stan pola aplikacji używa `value` binding jak w b04.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Bindingi, akcje i jakakolwiek Logic są wykonywane w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Kliknij zielony: wyświetlacz sekcji pokazuje `chip-green`ponieważ dziecko było celem zdarzenia.
2. Wpisz „cat“: długość staje się 3, a ostatni klawisz odzwierciedla ostatnie naciśnięcie klawisza.
3. Przesuń nad/poza pole: jego klasa zmienia się, a następnie wraca do card.

## Zmień i sprawdź się

Dodaj `connect_onfocus="this.SET('.key', 'focused')"` do wejścia, przeładuj i skoncentruj się na nim przed pisaniem.

**Odpowiedź:** Ostatni klawisz najpierw pokazuje focus; pisanie go następnie zastępuje kluczem zdarzenia klawiatury. Tym samym kontekstem Source rozwiązuje się `.key`.

## Ten sam przykład na różnych etapach

W przypadku większości edycji pól, z b04 `value` pointer zastępuje autorski handler od input do Data. Ta lekcja o zdarzeniach pozostaje przydatna, gdy sam ładunek zdarzenia ma znaczenie. Oba to mechanizmy 0.2.0, a nie oddzielne kamienie milowe wydania.

## Ograniczenia i następny krok

Usunięcie węzła usuwa jego listenery. Nazwane handlery wymagają punkcie `group.method` z `js_requires`; metoda Logic w korzeniu używana przez `func` nie jest substytutem. Wspólna galeria nie ma hosta zasobów; lekcja grupy nazwanych należy do genro-kajenn. Kod wbudowany wymaga permisywnego profilu CSP.

Kontynuuj z [c08 · End-to-end story](../04-complete_examples/01-end_to_end.md). Zobacz też [przewodnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) wyjaśnia pełną umowę.

**Przykładowe dane:** `01-events_data.tytx` dostarczają początkową Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan UI; wiązania obsługują późniejsze edycje.

</details>

# Uruchom kontroler z przycisku

**Spróbuj:** Naciśnij pierwszy przycisk normalnie, a następnie z Shift lub Alt. Jego zagnieżdżony kontroler otrzymuje liczbę kliknięć i modyfikatory; inne przyciski uruchamiają ścieżki Data.

Kontroler wewnątrz przycisku uruchamia się po kliknięciu. Dowiesz się, jak przycisk dostarcza parametry kliknięcia, w tym klawisze modyfikujące, do akcji.

**Zastosowania:** Wiązanie danych i lokalne kontrolery przycisków.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Użyj jednego zadeklarowanego mechanizmu przycisku i sprawdź jego parametry kliknięcia.

**Przed tą lekcją:** [c02 · Kontroler](../01-logic/02-controller.md), [c05 · Metody węzła](../01-logic/05-node_methods.md).

## Przeczytaj stronę

Pierwszy przycisk ma zagnieżdżony kontroler; pozostałe używają `fire` lub `fire_<name>`. Pierwszeństwo mechanizmu nie jest wyborem: łączenie mechanizmów na jednym przycisku to błąd. Mechanizm czyni go przyciskiem niepodlegającym wysłaniu.

```python
button = nested.button("Press me, also with Shift or Alt", id="press")
button.dataController("this.SET('.clicks', button_counter)")
```

Ten zmniejszony fragment skupia się na liczniku; dostarczona strona również zapisuje klawisze modyfikujące. `button_counter`, wartości logiczne modyfikatorów i `_evt` są dostarczane przez Gramlot.

Python tworzy Source na serwerze; jego odpowiednik JavaScript tworzy go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i wszelka Logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Kliknij pierwszy przycisk z Shift: licznik 1 i klawisze Shift.
2. Kliknij Zapisz z Alt: wynik mówi „fired with Alt“.
3. Kliknij Zapisz i zamknij bez modyfikatorów: dziennik odbiera „save, close“ w kolejności deklaracji.

## Zmień to i sprawdź się

Dodaj kolejne kliknięcie do pierwszego przycisku bez modyfikatorów.

**Odpowiedź:** licznik wynosi 2 i klawisze stają się żadne. Nie napisałeś rutyny inkrementacji licznika ani nie wyodrębniłeś modyfikatorów ze zdarzenia przeglądarki sam.

## Ten sam przykład na różnych etapach

Później w **0.2.14** [c11 · Wywołaj po kliknięciu](../../04-rpc/01-server_calls/03-call_on_click.md)ten sam wzorzec zagnieżdżonego przycisku używa `dataRpc` dla wywołania serwera. Struktura dostarcza wysłanie, obsługę odpowiedzi/błędów i umieszczenie wyniku, więc kontroler kliknięcia nie musi sam koordynować żądania. Oba etapy pozostają jawne; lokalne akcje nie implikują nagle trwałości serwera.

## Ograniczenia i następny krok

Licznik należy do przycisku i przetrwa odbudowę tego węzła; nowo utworzony przycisk nie ma tej samej tożsamości. Nie dodawaj `action` do istniejącego przycisku z zagnieżdżonym kontrolerem.

Kontynuuj z [c07 · Zdarzenia](../03-events/01-events.md). Zapoznaj się również z [przewodnikiem wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) wyjaśniającym pełną umowę.

**Przykładowe dane:** `01-button_controller_data.tytx` dostarcza początkową Bag w Python i JavaScript. Domyślne interfejsy inicjalizują stan UI; wiązania danych obsługują późniejsze edycje.

</details>

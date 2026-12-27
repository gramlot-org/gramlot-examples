# Wywoływanie metod na węźle Source

**Spróbuj:** Spróbuj SET, PUT i FIRE i porównaj wartość z licznikiem powiadomień. GET odczytuje zapisaną wartość, łącznie z cichym PUT.

Przyciski odczytują i zmieniają dane na różne sposoby. Dowiesz się różnicy między zapisami powiadamiającymi, zapisami cichymi, odczytami i zdarzeniami uruchamianymi.

**Zastosowania:** Metody Source, Data i węzła lokalnego.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Rozróżnianie zapisów powiadamiających, zapisów cichych, odczytów i zdarzeń uruchamianych.

**Przed tą lekcją:** [b01 · Wskaźniki](../../02-binding/01-paths_and_updates/01-pointers.md), [c02 · Kontroler](02-controller.md), [c04 · Wyrażenia inline](04-inline_expressions.md).

## Przeczytaj stronę

Akcje wywoływają metody ich węzła Source: `SET` zapisuje i powiadamia, `GET` odczytuje, `PUT` zapisuje cicho, `FIRE` powiadamia nawet dla tej samej uruchomionej wartości i cicho resetuje się następnie. `FIRE_AFTER` planuje uruchomienie za milisekundy i należy do okresu życia węzła.

Licznik powiadomień jest obserwatorem `.value`; `.read` to tylko wyświetlony snapshot wykonany przez wartość GET.

Python tworzy Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Bindingi, akcje i jakakolwiek logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź rezultat

1. Zacznij z wartością 0 i liczbą powiadomień 0. Kliknij PUT: wyświetlana wartość pozostaje 0.
2. Kliknij wartość GET: jej snapshot pokazuje 10. Kliknij SET: odczytuje 10, zapisuje 11 i wyświetlana wartość staje się 11; powiadomienia stają się 1.
3. Uruchom „teraz“ dwa razy: pingi postępują dwa razy. FIRE_AFTER raportuje „później“ po około jednej sekundzie.

## Zmień to i sprawdź się

Przeładuj i kliknij PUT dwa razy, potem wartość GET, potem SET.

**Odpowiedź:** snapshot 20, następnie wyświetlana wartość 21 i jedno powiadomienie. Ciche zapisy zmieniają dane, chociaż subskrybowane wyświetlacze nie zostały powiadomione.

## Ograniczenia i następny krok

PUT nie jest drugim magazynem stanu i nie oznacza, że zapis się nie powiódł. Nie używaj tego, gdy inne widoki muszą się natychmiast aktualizować. Opóźnione uruchomienie jest anulowane po usunięciu jego węzła właściciela.

Kontynuuj z [c06 · Kontroler przycisków](../02-actions/01-button_controller.md). Zobacz też [przewodnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) wyjaśnia pełną umowę.

**Przykładowe dane:** `05-node_methods_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Domyślne interfejsy inicjalizują stan interfejsu; bindingi obsługują późniejsze edycje.

</details>

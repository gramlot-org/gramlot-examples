# Wywoływanie serwera po zmianie wartości

**Spróbuj:** Zmień ilość kilka razy szybko. Żądanie rozpoczyna się po wstrzymaniu pisania; porównaj status i zwróconą cenę.

Pole żąda wyniku po zmianie wartości. Dowiesz się, jak opóźnienie grupuje pobliskie zmiany i jak strona rozróżnia oczekujące żądanie od ostatniego otrzymanego wyniku.

**Zastosowania:** Wiązanie danych i opóźnione reaktywne `dataRpc` wywołania.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Odroczenie wywołania endpointu i rozróżnienie wartości oczekujących od otrzymanych.

**Przed tą lekcją:** [c02 · Controller](../../03-controllers/01-logic/02-controller.md), [c09 · Endpoint](01-endpoint.md).

## Przeczytaj stronę

Endpoint `quote` nalicza 10 za każdą sztukę poniżej ilości 10 i 8 za sztukę od 10 wzwyż. `quantity="^.quantity"` wyzwala wywołania; `_delay=500` czeka na przerwę. `_onCalling` zapisuje status przed wysłaniem, `_onResult` po zapisaniu `.total`.

```python
pane.dataRpc("quote", result_path=".total", quantity="^.quantity", _delay=500, _init=True,
             _onCalling="this.SET('.status', 'Asking the server for ' + quantity)",
             _onResult="this.SET('.status', 'Answered ' + result + ' for ' + quantity)")
```

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Metody Endpoint/fragment wykonują się tam także; wiązania i wszelka Logic wykonują się w przeglądarce. Worker nie jest prywatnym serwerem.

## Spróbuj i przewidź wynik

1. Czekaj na „Odpowiedź 10 za 1“.
2. Zmień Ilość na 12, następnie przerwij pisanie. Po pauzie i odpowiedzi oczekuj suma 96 i „Odpowiedź 96 za 12“.
3. Na HTTP sprawdź `quote` wywołania; wiele zmian w ciągu jednego 500 ms cichego okna są łączone, ale zmiany rozmieszczone dalej mogą każda wywoływać.

## Zmień to i sprawdź się

Spróbuj ilości 9 i 10 osobno, czekając na każdą odpowiedź.

**Odpowiedź:** suma 90 i 80. Próg endpointu, a nie sztuczka wyświetlania na kliencie, zmienia cenę jednostkową. Wolna sieć może uczynić status Pytanie łatwiej widocznym.

## Ten sam przykład na różnych etapach

c02 używało `_delay` na lokalny efekt statusu wyszukiwania. c10 ponownie wykorzystuje tę deklarację do obliczeń serwera; nie jest potrzebny dodatkowy timer aplikacji, wywołanie fetch ani oddzielny zapis wyniku na Dane. Obliczenia endpointu pozostają kodem serwera.

## Ograniczenia i następny krok

Odroczenie nie jest gwarancją jednego żądania dla wszystkich wzorców pisania. `_delay` zastępuje zaplanowane wywołanie, nigdy wywołanie w locie: jedno wywołanie jest w locie jednocześnie, jego odpowiedź jest zawsze zapisywana, pierwszy wyzwalacz podczas lotu czeka z jego argumentami i jest wysyłany po odebraniu odpowiedzi, a późniejsze wyzwalacze nic nie robią, gdy jeden czeka. Wynik `false` z `_onCalling` nie robi żadnego wywołania. Callbacki tutaj są inline i wymagają dozwolonego profilu CSP.

Kontynuuj z [c11 · Wywołaj po kliknięciu](03-call_on_click.md). Zapoznaj się także z [przewodnikiem wywołań serwera](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) opisującym pełną umowę.

**Dane przykładowe:** `02-call_on_change_data.tytx` dostarczają początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan UI; bindingi obsługują późniejsze edycje.

</details>

# Zdefiniuj i wywołaj endpoint serwera

**Spróbuj:** Strona wysyła cenę i stawkę VAT raz przy starcie. Serwer zwraca kwotę brutto, która pojawia się poniżej przez wiązanie danych.

Endpoint odbiera parametry i zwraca wartość, która pojawia się na stronie. Dowiesz się jak `dataRpc` umieszcza wynik w Data bez samodzielnego pisania obsługi żądań i odpowiedzi.

**Używa:** wiązania danych i `dataRpc`. Host uruchamia endpoint: Python, Node/Bun lub samodzielny Worker.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Śledź deklaratywne wywołanie endpointu od parametrów do Data.

**Przed tą lekcją:** [c01 · Formuła](../../03-controllers/01-logic/01-formula.md), [c08 · Historia end-to-end](../../03-controllers/04-complete_examples/01-end_to_end.md).

## Przeczytaj stronę

Endpoint oblicza **wartość**, nie Source. Python oznacza `with_vat` z `@endpoint`; JavaScript wywołuje `Page.registerEndpoint('with_vat')`. `dataRpc` dostarcza wywołanie i umieszczenie wyniku.

```python
pane.dataRpc("with_vat", result_path=".gross", price="=.price", rate="=.rate", _init=True)
```

`=` odczytuje wartości dla początkowego wywołania bez czynienia ich wyzwalaczami. `_init` uruchamia się po zainstalowaniu początkowych Data i wartości domyślnych. Python otrzymuje argumenty nazwane i deklaruje `**kwargs` dla dodatkowych autorskich argumentów; JS otrzymuje jeden obiekt. Każde wywołanie serwera tworzy świeżą stronę, więc jej pola nie są magazynem sesji.

Obaj bliźniacy zaokrąglają sumę w górę do centa z `floor(x + 0.5) / 100`. Python's `round` zaokrągla w górę do parzystości i `Math.round` zaokrągla w górę, więc dla ceny 0,5 i stawki 1 Python `round` daje 0,5 i `Math.round` daje 0,51.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Metody endpoint/fragment wykonują się tam; wiązania i wszelka logika wykonują się w przeglądarce. Worker nie jest prywatnym serwerem.

## Spróbuj i przewidź wynik

1. Spodziewaj się Ceny 12,5, stawki VAT 22 i po odpowiedzi Sum 15,25.
2. W środowisku HTTP filtruj żądania sieciowe dla kopert RPC z `name: "with_vat"`; bootstrap/main to osobne wywołanie. W samodzielnym używa to wiadomości Worker, nie HTTP.

## Zmień to i sprawdź się

Zmień `invoice.price` na 20 w `01-endpoint_data.tytx` i odśwież.

**Odpowiedź:** suma 24,4, z `floor(20 * 122 + 0.5) / 100`. `result_path` kieruje wartość do Data; istniejący `^.gross` wyświetlacz następnie podąża bez osobnej procedury obsługi odpowiedzi na DOM.

## Ten sam przykład w różnych etapach

Powróć do obliczonej sumy brutto z c01. Tam przeglądarka właśnie formułę; tutaj endpoint strony ją posiada i `dataRpc` deklaruje transport/obsługę wyniku. To dodaje granicę serwera, więc nie jest twierdzeniem o mniejszej liczbie linii całkowitych niż formuła lokalna. Uproszczenie to usunięcie kodu koperty żądania i routingu wyniku z aplikacji.

## Ograniczenia i następny krok

Ta lekcja wysyła jedno wstępne wywołanie; nie ma dynamicznej kontroli cen ani trwałości. VAT to procent, w odróżnieniu od stawki ułamkowej z c01. Nie wnioskuj o integracji logowania lub bazy danych z punktu końcowego.

Przejdź do [c10 · Wywołanie przy zmianie](02-call_on_change.md). Zapoznaj się również z [przewodnikiem po wywołaniach serwera](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) opisującym pełną umowę.

**Przykładowe dane:** `01-endpoint_data.tytx` dostarczają początkowy Bag w Pythonie i JavaScript. Domyślne ustawienia interfejsu inicjują stan UI; bindingi obsługują późniejsze edycje.

</details>

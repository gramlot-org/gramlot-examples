# Organizuj zachowanie w klasie Logic

**Spróbuj:** Zmień cenę i porównaj wynik z rabatem oraz licznik zmian. Strona deklaruje pola; dwie metody Logic zapewniają zachowanie.

Otwórz **Code → Logic** aby zobaczyć, jak strona rejestruje te dwie metody na `logic` proxy. Formuła ceny i licznik zmian używają tego samego wiązania ceny.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Ponownie użyj zachowania przeglądarki, nadając nazwę metodzie Logic.

**Przed tą lekcją:** [c01 · Formula](01-formula.md), [c02 · Controller](02-controller.md).

## Przeczytaj stronę

Strona Python deklaruje `func="finalPrice"`; `03-named_logic_aux.js` rejestruje metody przeglądarki na `logic` proxy dla wszystkich trzech języków. Metoda formuły przyjmuje rozwiązane parametry i zwraca wartość. Metoda kontrolera otrzymuje `(node, kwargs)` i zapisuje Data za pomocą `node.SET`.

```python
pane.dataFormula(".final", func="finalPrice", price="^.price", threshold=100, _init=True)
```

`finalPrice` stosuje 10% rabatu przy/powyżej progu. Licznik przechowuje `this.changes` na proxy przeglądarki i publikuje liczbę oraz powód poprzez `node.SET`.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i każda Logic wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python. Przeczytaj kartę galerii **logic.js** (klasę Logic z `03-named_logic.js`) obok źródła Python.

## Spróbuj i przewidź wynik

1. Początkowa cena 80 daje końcową 80; kontroler zmian nie policzy jeszcze edycji.
2. Zastąp Price wartością 120: końcowa staje się 108. Licznik zmian rośnie dla każdej emitowanej edycji wejścia; `_reason` wyjaśnia wyzwalacz.

## Zmień to i sprawdź się

Dodaj drugą formułę używając `func="finalPrice"`, inną ścieżkę wyniku `.other_final`i `threshold=200`; dodaj akapit powiązany z `.other_final`.

**Odpowiedź:** przy cenie 120 oryginalna formuła daje 108, a druga daje 120. Ta sama metoda jest ponownie użyta; różnią się tylko deklaracje i próg.

## Ćwiczenie zasobów

Utwórz `03-named_logic.css` obok strony i dodaj `#final { font-weight: bold; }`. Przeładuj i sprawdź żądanie arkusza stylów. Ostateczna cena pojawia się pogrubiona, ponieważ serwer ładuje pasujący towarzyszący arkusz stylów. Usuń tymczasowy styl po ćwiczeniu.

## Ograniczenia i następny krok

Named Logic działa bez kompilacji inline w czasie wykonywania. Metoda root `func` nie staje się nazwana `connect_on` group: nazwy zdarzeń z kropkami potrzebują grupy zasobów niedostępnej w galerii FileServer. Importy tylko dla serwera nie mogą być umieszczone w module, który przeglądarka importuje dla Logic.

Kontynuuj z [c04 · Inline expressions](04-inline_expressions.md). Przewodnik [data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-060) wyjaśnia pełną umowę.

**Przykładowe dane:** `03-named_logic_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan UI; bindowania obsługują późniejsze edycje.

</details>

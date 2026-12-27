# Używaj krótkich wyrażeń wstawkowych

**Spróbuj tego:** Edytuj nazwę i wynik. Krótkie wyrażenia aktualizują pozdrowienie i komunikat zaliczenia/niezaliczenia bezpośrednio z innych atrybutów ich węzła.

Małe wyrażenia obliczają, co element wyświetla bezpośrednio z jego danych wejściowych. Nauczysz się formatować wynik lokalny bez dodawania kolejnego obliczanego pola Data.

**Zastosowania:** Wiązanie danych i wyrażenia wstawkowe.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Oblicz lokalną wartość wyświetlaną bez przechowywania kolejnego pochodnego pola Data.

**Przed tą lekcją:** [c01 · Formuła](01-formula.md), [c03 · Logika nazwana](03-named_logic.md).

## Przeczytaj stronę

`==` rozpoczyna wyrażenie przeglądarki. Jego nazwy pochodzą z innych atrybutów tego samego węzła Source: `first="^.first"`, `last="^.last"`: lub `score="^.score"`.

```python
result.h2("==first + ' ' + last", first="^.first", last="^.last", id="full-name")
```

Werdykt używa wyniku do tekstu, klasy i tytułu; pasek SVG używa wyniku × 3 do szerokości. Przycisk `action` ustawia `.started` po `disabled` staje się fałszem.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i jakakolwiek Logic wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Spodziewaj się Ady Lovelace, wynik 40, „Jeszcze nie“, szerokość paska 120 i Start wyłączony.
2. Przesuń wynik na 60: werdykt staje się Zaliczył i szerokość staje się 180.
3. Zaakceptuj zasady, a następnie Start: pojawi się tekst Started.

## Zmień to i sprawdź się

Przewidź wynik przy dokładnie wyniku 50, a następnie spróbuj.

**Odpowiedź:** Zaliczył i szerokość 150, ponieważ warunek używa `>= 50`. Zmiana na `> 50` zmienia tę granicę, a nie mechanizm wiązania.

## Ten sam przykład na różnych etapach

Dla wartości używanej tylko przez jeden wyświetlacz porównaj `.full_name` dataFormula oraz `^.full_name` nagłówek z `==` nagłówkiem powyżej: usuwa dodatkowe miejsce docelowe i dostawcę. Oba są opcjami 0.2.0. Zachowaj formułę nazwaną/współdzieloną, gdy wynik jest potrzebny w innym miejscu; mniej linii nie jest jedynym kryterium.

## Ograniczenia i następny krok

Wyrażenia/skrypty wstawkowe wymagają dozwolonego profilu CSP i nie są kodem ładowanym z Data. Nie nauczaj przestarzałych makr SET. Wyrażenie nie może używać innego `==` atrybutu jako obliczanej zależności; użyj formuły Data, gdy kilka węzłów potrzebuje jednego wyniku.

Dla szablonów atrybutów porównaj [c16 · Projekcja atrybutu](../03-events/03-attribute_projection.md): gniazdo `{name}` po `:` wskaźnika odczytuje zadeklarowany atrybut równorzędny, a zwykły `${name}` tekst pozostaje dosłowny. Ani jeden nie zezwala na łańcuchy `==` atrybutów.

Kontynuuj z [c05 · Metody węzła](05-node_methods.md). Zobacz również [przewodnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) wyjaśnia pełną umowę.

**Przykładowe dane:** `04-inline_expressions_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan UI; wiązania obsługują późniejsze edycje.

</details>

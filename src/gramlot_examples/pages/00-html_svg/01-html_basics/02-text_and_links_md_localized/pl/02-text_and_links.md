# Tekst i linki

**Spróbuj tego:** Postępuj za linkiem lokalnym i porównaj wyróżnienie, tekst w cudzysłowach i przykład kodu. Wartość dosłowna <tag> pozostaje tekstem zamiast stać się elementem HTML.

Akapity, wyróżnienie i linki na jednej stronie. Dowiesz się, jak łączyć tekst i elementy, zachowując zwykły tekst bezpiecznym do wyświetlenia.

**Zastosowania:** Source i natywny HTML/SVG. Bez wiązania danych.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Redaguj mieszany tekst i linki, zachowując tekst dosłowny.

**Przed tą lekcją:** [e01 · Hello World](01-hello_world.md). 

## Przeczytaj stronę

Akapit zawiera tekst i `strong`, `em`, `span` oraz `a` elementy potomne. Para `pre().code(...)` przedstawia kod jako tekst. Łącze fragmentu używa HTML `id`, a nie etykiety Source.

```python
main_content.h3("A local destination", id="destination")
main_content.a("Jump back to the heading", href="#destination")
```

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i dowolna logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Znajdź dosłowną wartość `<tag>` tekst: jest wyświetlany, a nie zamieniony na element.
2. Aktywuj „Wróć do nagłówka“: przeglądarka przechodzi do „Lokalna destynacja“. Łącze do standardów otwiera zewnętrzną stronę oddzielnie.

## Zmień to i sprawdź się

Dodaj `main_content.h3("More", id="more")` oraz `main_content.a("Read more", href="#more")`.

**Odpowiedź:** nowy łącze przeskakuje do nowego nagłówka. Zmiana tylko `href` na `#missing` nie tworzy destynacji: obie nazwy muszą się zgadzać.

## Ograniczenia i kolejny krok

Łącze zewnętrzne wymaga połączenia sieciowego. Łącza lokalne to natywna nawigacja przeglądarki, nie router Gramlot ani żądanie dla zdalnego Source.

Kontynuuj z [e03 · Listy](03-lists.md). Patrz też [dokumentacja autorstwa](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) wyjaśnia pełną umowę.

</details>

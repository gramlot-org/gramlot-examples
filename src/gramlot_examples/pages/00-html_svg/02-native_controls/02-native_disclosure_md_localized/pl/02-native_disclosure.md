# Ujawnianie i postęp

**Spróbuj tego:** Otwórz i zamknij każde pytanie. Pasek postępu i miernik pokazują ustalone wartości przykładowe; otwarcie pytania nie rozpoczyna zadania.

Rozwijalne szczegóły, pasek postępu i miernik. Dowiesz się, jak deklarować kontrolki, których podstawowe zachowanie jest już dostarczane przez przeglądarkę.

**Zastosowania:** Source i natywny HTML/SVG. Bez wiązania danych.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Rozpoznaj zachowanie dostarczane przez natywny HTML zamiast kodu aplikacji.

**Przed tą lekcją:** [e03 · Listy](../01-html_basics/03-lists.md), [e04 · Semantyczna strona](../01-html_basics/04-semantic_page.md). 

## Przeczytaj stronę

Każdy `details` zawiera `summary` i akapit odpowiedzi. Przeglądarka przełącza ujawnianie. `progress(value=70, max=100)` i `meter(value=8, max=10)` to ustalone pomiary z wyraźnymi etykietami.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i wszelka logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Otwórz i zamknij pytanie "Czym jest Source?". Odpowiedź zmienia widoczność bez autorskiego kontrolera.
2. Czekaj: Przygotowanie pozostaje na 70% i jakość pozostaje na 8 z 10.

## Zmień to i sprawdź się

Dodaj kolejne pytanie/odpowiedź do krotek i zmień wartość postępu na 80 **i** jej etykietę na "Przygotowanie: 80%".

**Odpowiedź:** kolejne ujawnianie i pasek 80% pojawiają się po przeładowaniu. Aktualizacja tylko paska pozostawiłaby mylącą etykietę; ten etap nie ma wiązania, aby je synchronizować.

## Ten sam przykład na różnych etapach

Później b11 powraca do FAQ z `open="^.faq_open"`: jedno pole wyboru kontroluje oba ujawnienia. Framework projektuje tę jedną wartość do każdej deklaracji; nie jest potrzebna lista ręcznych operacji otwarcia/zamknięcia.

## Ograniczenia i następny krok

Nie mierzy się żadne zadanie na żywo ani postęp w tle. Natywne ujawnianie nie jest wiązaniem danych.

Kontynuuj z [e08 · Kształty SVG](../03-svg/01-svg_shapes.md). Artykuł [odniesienia autorskiego](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) wyjaśnia pełną umowę.

</details>

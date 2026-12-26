# Zbuduj kompletną stronę wydarzenia

**Spróbuj tego:** Użyj nawigacji strony, przejrzyj harmonogram i otwórz pytanie. Ta kompletna statyczna strona łączy małe techniki HTML i SVG z wcześniejszych lekcji.

Kompletna strona wydarzenia łącząca fragmenty HTML i SVG z tej sekcji. Dowiesz się, jak zorganizować większą stronę w małe metody budowania. Później, **Kompletna strona z bindingiem** powoduje, że ta sama strona następuje wspólnym Data.

**Używa:** Source i natywny HTML/SVG. Bez bindingu Data.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Złóż kompletną statyczną stronę z już zrozumianych sekcji Source.

**Przed tą lekcją:** [e04 · Strona semantyczna](../01-html_basics/04-semantic_page.md), [e07 · Natywne ujawnianie](../02-native_controls/02-native_disclosure.md), [e09 · Kompozycja SVG](../03-svg/02-svg_composition.md), [e11 · Raport statyczny](02-static_report.md). 

## Przeczytaj stronę

`main` wywołuje pomocników dla nagłówka, bohatera, punktów zwrotnych, harmonogramu, prelegentów, mapy i FAQ. Karty harmonogramu i prelegentów czytają lokalne krotki. Natywne linki zakotwiczenia łączą nawigację z identyfikatorami sekcji; mapa to ilustracja SVG.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Bindingi, akcje i dowolna Logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź rezultat

1. Śledź Schedule i policz trzy sesje; Speakers pokazuje Mirę i Theo.
2. Otwórz FAQ dotyczące mapy: mówi, że mapa nie jest interaktywna. Nie ma akcji rezerwacji.

## Zmień to i sprawdź się

Dodaj czwartą krotkę sesji, następnie zmień podpis tabeli z „Trzy krótkie sesje“ na „Cztery krótkie sesje“.

**Odpowiedź:** cztery wiersze pojawiają się po przeładowaniu; podpis wymaga własnej edycji, ponieważ jest dosłowny. Dodanie prelegenta do sesji nie dodaje automatycznie karty prelegenta: `SPEAKERS` jest osobnym zbiorem danych.

## Ten sam przykład na różnych etapach

Zachowaj tę stronę jako wcześniejszy etap. W **0.2.0**, [b11 · Kompletna strona z bindingiem](../../02-binding/04-complete_page.md) ponownie odwiedza stronę wydarzenia: jeden tytuł Data prowadzi wiele tekstów, jedna flaga prelegenta kontroluje zarówno wiersz jak i kartę, i jedna flaga FAQ kontroluje każdą odpowiedź. Te wspólne wskaźniki eliminują oddzielny kod aktualizacji dla każdego miejsca docelowego; nowe formanty sprawiają, że późniejsza strona jest belsza, a nie uniwersalnie krótsza.

## Ograniczenia i następny krok

„Kompletna“ oznacza złożony przykład funkcji na tym etapie, a nie aplikację rezerwacyjną lub pokrycie wszystkich interfejsów API Gramlot.

Kontynuuj z [e13 · Plac zabaw Live Source](../../07-tools/01-live_source.md). Zobacz też [dokumentacja autorska](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) wyjaśnia pełną specyfikację.

</details>

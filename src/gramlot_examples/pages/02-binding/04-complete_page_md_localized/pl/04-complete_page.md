# Kompletna strona sterowana danymi

**Spróbuj tego:** Edytuj kontrolki powiązane na stronie i obserwuj powtarzające się wartości na kompletnej stronie. Porównaj tę wersję na żywo z wcześniejszą stroną statyczną.

Strona eventów z **Kompletna strona** teraz jest sterowana wspólnymi danymi. Zmień jedną wartość i zobacz, jak aktualizuje się w kilku miejscach. Nauczysz się, jak uczynić istniejącą stronę interaktywną, zachowując jej strukturę.

**Używa:** Source, Data, wskaźników i natywnego wiązania. Brak połączeń z endpointem.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Ponownie odwiedź stronę eventów ze wspólnymi danymi sterującymi kilkoma miejscami docelowymi.

**Przed tą lekcją:** [e12 · Kompletna strona](../00-html_svg/04-page_composition/03-complete_page.md), [b05 · Pole wyboru i przycisk opcji](02-editing/02-checkbox_radio.md), [b06 · Styl i widoczność](03-presentation/01-style_and_visibility.md), [b10 · Kształty SVG z wiązaniem](03-presentation/03-svg_shapes.md).

## Przeczytaj stronę

Rekord `event` Data steruje tytułem, widocznością prelegenta, wyborem mapy i FAQ. `html_main`, przechowywany w `main_content`, jest punktem orientacyjnym HTML.

```python
header.h1("^.title", id="title")
header.textbox(lbl="Event title", value="^.title", live=True, id="title-field")
# In the hero:
hero.p("^.title")
```

Jedna flaga prelegenta steruje wierszem harmonogramu i kartą prelegenta. Sesja wspólna nie ma wskaźnika widoczności i pozostaje widoczna. Radia boolowskie sterują pierścieniami mapy; oba ujawnienia FAQ wiążą się `open` z jedną flagą.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i wszelka logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Edytuj Tytuł wydarzenia: nagłówek i tekst bohatera zmieniają się razem.
2. Usuń zaznaczenie Sesje Theo: jego solo wiersz i karta stają się niewidoczne, zachowując miejsce; sesja wspólna pozostaje.
3. Wybierz Sala: jego pierścień pojawia się, a pierścień Studio znika. Zaznacz Otwórz wszystkie odpowiedzi: obie odpowiedzi FAQ się otwierają.

## Zmień to i sprawdź siebie

W `04-complete_page_data.tytx`zmień `event.title` i ustaw `event.show.theo` na false.

**Odpowiedź:** oba miejsca docelowe tytułu otrzymują nową wartość i oba miejsca docelowe Theo zaczynają się niewidocznie. Zmieniasz początkowe dane raz dla każdej koncepcji, a nie każdy węzeł Source, na który to wpływa.

## Ten sam przykład na różnych etapach

**Wcześniej e12:** harmonogram, karty i FAQ są statyczne, a mapa nie ma wyboru.

**Później 0.2.0:** `visible="^.show.theo"` można ponownie wykorzystać dla obu miejsc docelowych Theo; `open="^.faq_open"` steruje obydwiema odpowiedziami. Zestaw deklaratywnych wskaźników zastępuje osobne procedury aktualizacji dla każdego miejsca docelowego. Tytuł jest celowo ponownie wykorzystywany w bohaterze, którego wcześniejszy opis statyczny się różnił. Strona również pomija wcześniejszą sekcję Highlights: jest to wariant nauczania, a nie przepisanie piksel po pikselu.

## Ograniczenia i kolejny krok

Mapa nie posiada usługi routingu. Ręczne przełączanie natywnego ujawnienia nie jest deklarowane jako zapis zwrotny do `.faq_open`; współdzielone pole wyboru jest demonstracją sterowania stanem. Nie wykonywany jest zapis na serwerze ani rezerwacja.

Kontynuuj z [c01 · Formula](../03-controllers/01-logic/01-formula.md). Zobacz też [przewodnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) wyjaśnia pełną umowę.

**Dane przykładowe:** `04-complete_page_data.tytx` dostarczają początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan UI; wiązania obsługują późniejsze edycje.

</details>

# Karty z ikonami

**Spróbuj** — Usuń środkową kartę przyciskiem ×. Sprawdź, czy pierwsza i ostatnia karta zachowają swoje tytuły i ikony.

Trzy karty, każda z ikoną SVG. Nauczysz się łączyć tekst i rysunki. Przyciski × dodają kolejny krok: usunięcie karty ze Source powoduje także jej usunięcie z ekranu. Wróć do przycisków po **Zdarzenia**.

**Użycia** — Source, HTML, SVG i obsługa kliknięcia w przeglądarce.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Usuń gałąź Source i pozwól Gramlot usunąć odpowiadający mu DOM.

**Przed tą lekcją:** [e09 · Kompozycja SVG](../03-svg/02-svg_composition.md), [c07 · Zdarzenia](../../03-controllers/03-events/01-events.md). 

## Przeczytaj stronę

Każdy przycisk × jest bezpośrednim dzieckiem swojej karty. W obsłudze zdarzenia kliknięcia, `this.parentNode` to węzeł Source karty. Wywoływanie `card.parentBag.popNode(card.label)` usuwa tę kartę i jej SVG, niezależnie od tego, gdzie grupa jest zamontowana.

Etykiety `structure`, `drawing` i `reading` identyfikują rodzeństwo w tej samej Bag Source. A `nodeId` identyfikuje węzeł Source na całej stronie. HTML `id` identyfikuje element DOM.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Powiązania, akcje i wszelka logika wykonują się w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Kliknij × na Rysunku. Dokładnie ta karta znika, a dwie pozostałe zostają.
2. Usuń pozostałe, a następnie przeładuj: wszystkie trzy wracają, ponieważ host buduje początkowy Source ponownie.

## Zmień to i sprawdź się

Dodaj czwartą krotkę do `CARDS` i dopasowaną gałąź w `icon`. Daj kroce nową etykietę Source, następnie przeładuj i usuń ją.

**Odpowiedź:** pojawiają się cztery karty, a usunięcie nadal celuje w jedną etykietę. Ponowne użycie etykiety innej karty nie dałoby jej niezależnej, stabilnej tożsamości.

## Ten sam przykład na różnych etapach

Na późniejszym etapie powiązania b08 i c08 owijają powiązane operacje Source w nazwane Logic i łączą je z Data. W przypadku wartości, które jedynie zmieniają geometrię/tekst, b07 zastępuje powtarzane zapisy Source wskaźnikami; usunięcie struktury nadal używa operacji Source.

## Ograniczenia i kolejny krok

Zmiany są lokalne, nie utrwalane ani synchronizowane z serwerem. Karty zawierają tylko Source; deklaracja przycisku to późniejsza warstwa zachowania wbudowanego. Zainstalowana tutaj towarzysząca Logic jest pusta.

Kontynuuj z [e11 · Raport statyczny](02-static_report.md). Z kolei [przewodnik dla autorów](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) wyjaśnia cały kontrakt.

</details>

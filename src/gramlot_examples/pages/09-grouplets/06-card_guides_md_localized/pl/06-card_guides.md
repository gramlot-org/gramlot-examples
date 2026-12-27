# Przewodniki kart

Nowy operator przejmuje zlecenie Warsztatu Północnego na dwanaście lamp. Karta klienta identyfikuje osobę, która może zatwierdzić zmiany; karty adresu dostawy i zagnieżdżone określają kiedy i gdzie towary powinny dotrzeć. Po szkicu następuje podsumowanie przekazania na żywo.

## Wypróbuj pełny przepływ pracy

1. Otwórz **Przewodnik dla North Workshop Ltd** korzystając z przycisku informacji. Przeczytaj
   wskazówki dotyczące kontaktu handlowego, poczty e-mail i telefonu, a następnie zamknij klawiszem Escape.
2. Zmień kontakt na **Sam Taylor** i miasto dostawy na **Bath**.
3. Otwórz **Przewodnik dla planu dostawy**. Jego paragrafy bieżącego celu i kontaktu
   używają tych wartości, po których następuje lista kontrolna rezerwacji przewoźnika.
4. Oznacz dostawę jako **Sprawdzona**, złóż ją, a następnie otwórz jej przewodnik z zachowanego
   nagłówka. Przeczytanie instrukcji nie rozszerza karty ani nie zmienia szkicu.
5. Rozwiń dostawę i otwórz **Przewodnik dla adresu warsztatu**. Wyjaśnia wszystkie sześć
   pól docelowych i podaje znaczący przykład bramy/rampy załadunkowej.
6. Wyłącz **Pokaż przewodnik dostawy**: pusty przewodnik nie ma przycisku informacji.
   Przywróć go i przeładuj karty. Edycje, znaki przeglądu i stany składania pozostają.

Przewodniki klienta i adresu to wartości Markdown w `06-card_guides_data.tytx`. Każda karta używa `doc="^.guide"` względem własnej ścieżki danych, utrzymując przykładową zawartość dokumentu poza deklaracjami Python i JavaScript. Przewodnik dostawy to wartość Data wytwarzana przez zwykłą formułę danych z klienta, miejsca docelowego i kontaktu; doc="^.guide" ją podąża. Nie ma oddzielnego języka szablonu karty ani niejawnego doc_kw scalania. Jeśli te wartości Data zmienią się podczas otwartego okna, jego zawartość aktualizuje się bez zmiany biznesowych danych.

## Źródło i zakres

Python @source guided_cards konstruuje karty klienta i dostawy;
guided_delivery dostarcza pola dostawy i zagnieżdżoną kartę; guided_address
dostarcza pełny formularz adresu. Wszystkie trzy są pokazane w Kodzie z bliźniakami JavaScript. Otwieranie/zamykanie przewodnika nie wykonuje RPC. Przycisk informacji to natywny przycisk; Enter/Space go aktywuje, Escape lub Close zwraca fokus, a kliknięcia na zewnątrz zamykają.

Ten inkrementuje wyświetla czytaną na bieżąco treść Markdown na stronie. Surowy kod HTML jest pokazywany jako tekst, a niebezpieczne schematy adresów URL są odrzucane przez współdzielony renderer Markdown. Wspólne archiwum adresów dokumentacji, sekcji podręczników, edytowalnych notatek, języków i uprawnień pozostaje osobnym zasobem inkrementu resources/Kajenn jawnie wybranym przez właściciela. Tutaj nie jest symulowana żadna trwałość archiwum, edytowania ani rekordu klienta.

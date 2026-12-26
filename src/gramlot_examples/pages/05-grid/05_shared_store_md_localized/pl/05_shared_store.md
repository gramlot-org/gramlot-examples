# Dwie siatki, niezależne widoki

Siatki wyświetlają **te same węzły Bag** poprzez dwa niezależne widoki kolekcji. Pierwsza rozpoczyna się tylko od Mebli, posortowanych rosnąco po Kategorii i malejąco po Ilości. Druga rozpoczyna się od Ilości >= 2, posortowanej malejąco po Ilości i rosnąco po Cenie jednostkowej.

## Spróbuj

- Szukaj, sortuj lub przeciągaj wiersze w jednej siatce. Druga zachowuje swój własny filtr i kolejność.
- Kliknij **Przełącz ilość Krzesła lnianego**. Oba widoki widzą ten sam zaktualizowany rekord:
  przy zeru pozostaje w Meblach i opuszcza filtrowany widok. Przełącz
  ponownie, aby go przywrócić. Żaden rekord nie został skopiowany ani usunięty przez filtrowanie.
- Zmień rozmiar wiersza: jego wysokość należy również do tej siatki.
- Wyczyść jedno wyszukiwanie: tylko ten widok ujawnia wszystkie wiersze, zachowując bieżącą kolejność.

## Mieszana kolejność rosnąca i malejąca

1. Kliknij **Kategoria**: rosnąco, priorytet 1.
2. Shift-kliknij **Ilość**: rosnąco, priorytet 2.
3. Shift-kliknij **Ilość** ponownie: malejąco, wciąż priorytet 2.

Wynikiem jest **Kategoria ↑ 1, Ilość ↓ 2**. Zwykłe kliknięcie wybiera jedną kolumnę sortowania; Shift-kliknięcie zachowuje pozostałe. Każdy aktywny nagłówek pokazuje swoją strzałkę i numer priorytetu. Enter/Spacja na skoncentrowanym nagłówku ma takie samo zachowanie, włącznie ze Shift. Przeciągnięcie wiersza przełącza tylko ten widok na kolejność ręczną.

## Przeczytaj kod

Obie deklaracje frameGrid używają `.rows`. Każde źródło Source siatki posiada
`BagCollectionView`; rodzic `BagCollectionStore` dostarcza oryginalne węzły i ich powiadomienia o zmianach. Indeksy sortowania i filtry nie są przechowywane na wspólnych węzłach biznesowych. Struktura siatki pozostaje zwykłą Data.

`sortedBy` i `filter` są deklaratywnymi żądaniami. Przykład dostarcza różne wartości początkowe; reaktywne powiązania mogą wydawać późniejsze żądania poprzez zmianę tych wartości. Bieżące interaktywne kryteria należą do widoku i nie zapisują się z powrotem do tych parametrów. Analiza numeryczna/datowa filtrów dziedziczy ustawienia regionalne przeglądarki.

Komórki pozostają tylko do odczytu. Przycisk wykorzystuje zwykłą metodę Logic do zmiany wspólnego Bag. Przeładowanie przywraca przykładowe wiersze i dwa widoki początkowe; w tym przykładzie nie ma zapisywania bazy danych ani zdalnego filtrowania.

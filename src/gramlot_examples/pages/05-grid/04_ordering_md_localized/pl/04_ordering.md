# Sortowanie wielokolumnowe i przeciąganie wierszy

Sortuj surowe wartości Bag według wielu kryteriów, a następnie ustaw ręczną kolejność wierszy.

## Spróbuj

Kliknij Kategoria, a następnie Shift+kliknij Ilość. Porównaj równe kategorie. Przeciągnij wiersz, aby przejść do ręcznej kolejności; wskaźniki sortowania zostaną wyczyszczone.

## Przeczytaj kod

Liczby sortują się jako surowe liczby Bag, łącznie z 2 i 12. Sortowanie oblicza indeks oparty na oryginalnych węzłach w widoku kolekcji tej siatki; nigdy nie zmienia kolejności ani nie dodawania adnotacji do biznesowego Bag. Przeciągnij wiersz przed lub za innym: `selfDragRows=True` prosi ten sam widok o zaktualizowanie jego indeksu i wyczyszczenie aktywnego sortowania. Inna siatka nad tym samym Bag zachowuje swój własny indeks i kryteria.

Sąsiedni `_data.tytx` zawiera przykładowe wiersze. Komórki są tylko do odczytu. Użyj ustawień galerii do porównywania motywów i trybu jasnego/ciemnego. Przeładowanie przywraca przykładowe dane; te przykłady nie są zapisywane na serwerze.

Dla mieszanych kierunków: kliknij Kategoria (rosnąco), Shift+kliknij Ilość (rosnąco), a następnie Shift+kliknij Ilość ponownie (malejąco). Strzałki nagłówka pokazują kierunek, a liczby pokazują priorytet. Te żądania wpływają tylko na ten widok siatki.

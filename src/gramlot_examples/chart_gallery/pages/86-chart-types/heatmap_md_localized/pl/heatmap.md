# Mapa ciepła

Pokaż aktywność według dnia tygodnia i godziny.

## Spróbuj

Edytuj liczbę w **Zdarzenia**. Komórka tego dnia i godziny zmienia kolor, a skala kolorów podąża za nowym minimum i maksimum danych.

Opróżnij komórkę: ten kwadrat pozostaje pusty, nigdy nie jest kolorowany jako zero.

## Przeczytaj deklaracje

- `captionField='day'` jest kategorią X i `secondCaptionField='hour'` jest kategorią Y. Obie pochodzą z wierszy.
- Pojedyncza miara `events` jest kolorem komórki. Skala przebiega od najmniejszej do największej wartości obecnej.
- Kolor skali pochodzi z `color` miary w `seriesOptions`.
- Dwa wiersze z tym samym dniem i godziną to błąd pokazywany w obszarze wykresu. Przygotuj jeden wiersz na parę.
- Tylko silnik ECharts rysuje mapę ciepła.

## Co to nauczą

Siatka wymienia jeden wiersz na komórkę; wykres rozmieszcza je w dwóch wymiarach. Nie jest obliczana żadna przestawka.

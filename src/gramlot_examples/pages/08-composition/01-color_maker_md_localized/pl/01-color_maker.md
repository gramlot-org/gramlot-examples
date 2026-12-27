# Wielokrotnego użytku twórca kolorów

**Spróbuj tego:** Otwórz paletę, wybierz Background, Text lub Shadow i przesuń suwak. Random zmienia tylko wybrany blok; trzy edytory używają tej samej metody przy różnych ścieżkach danych.

To jest przykład uczący się bloków Source wielokrotnego użytku.

Otwórz unoszącą się paletę ikoną palety obok tytułu. Wybierz blok klikając wewnątrz niego lub skupiając jeden z jego suwaków; jego tło zostanie wyróżnione. Unoszące się okno jest niemodalne i ruchome. Zamknij i otwórz je ponownie, aby zachować kolory.

Przesuń **Red**, **Green** lub **Blue** w jednym panelu. Jego próbka, numeryczna wartość RGB i część plakatu aktualizują się natychmiast. Pozostałe dwa panele zachowują swoje wartości. Paleta ma **jeden przycisk Random**. Przypisuje trzy losowe liczby całkowite od 0 do 255 tylko do wybranego bloku. Background jest początkowo wybrany przy użyciu domyślnego Data. Wybór należy do palety; wielokrotnego użytku pomocnik RGB nie wie, który blok jest wybrany i nadal używa tylko własnej względnej ścieżki danych.

Spróbuj suwaków również z klawiatury: skupij suwak i użyj klawiszy strzałek.

## Co warto zauważyć

Dziewięć suwaków jest tworzonych przez dwie pętle, nie dziewięć skopiowanych deklaracji.
`palette()` wywołuje `color_rgb()` na trzech sekcjach z różnymi względnymi ścieżkami danych:
`.background`, `.ink` i `.shadow`, poniżej `maker` strony.  ścieżki metody `^.red`, `^.green`, `^.blue` i `.rgb` pozostają niezmienione.

`color_rgb()` definiuje jedną formułę lokalną; jej trzy instancje obliczają się niezależnie.
`preview()` wiąże się z ich wynikami. Krótka akcja przycisku używa wybranego kontekstu do zapisania losowych wartości kanałów. Nie ma ręcznych aktualizacji DOM, RPC ani niestandardowej logiki przeglądarki. Kolory początkowe to domyślne interfejsy na suwakach. Przeładowanie ich przywraca; ten przykład nie zapisuje paletę.

## Przeczytaj kod w tej kolejności

1. **main**: otwórz paletę i skomponuj przykład.
2. **palette**: utwórz trzy konteksty, śledź wybór i losowo wybierz jeden.
3. **color_rgb / colorRgb**: pętli nad kanałami i oblicz lokalną wartość RGB.
4. **preview**: konsumuj trzy wyniki w stylach background, text i shadow.

Towarzyszący arkusz stylów obsługuje układ, typografię i responsywną prezentację; nie zawiera żadnego zachowania aplikacji. Kontrolki znajdują się w oddzielnej pływającej palecie, pozostawiając główny podgląd widocznym. Jasne i ciemne motywy galerii stylizują otaczające kontrolki; wybrane kolory plakatu są Twoje i mogą celowo powodować słabą kontrastowość.

## Użyj go ponownie w projekcie

Zobacz [przewodnik kompozycji](README.md) aby `from mywidgets import color_rgb`. Ekstrahuj metodę do funkcji akceptującej węzeł nadrzędny Source, bez `self`. Inny węzeł nadrzędny `datapath` przenosi wszystkie jego lokalne bindingi. Przekazanie tego samego kontekstu do dwóch instancji zamiast tego powoduje, że edytują one te same Data.

Ta sama reguła dotyczy większych bloków: formularz adresu klienta, panel filtru lub kartę podsumowania można funkcjonalizować, zanim będą musiały stać się nowym komponentem.

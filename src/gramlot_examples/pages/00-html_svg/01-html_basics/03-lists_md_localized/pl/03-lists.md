# Elementy podrzędne i style

> **Co się nauczysz**
>
> Utwórz kontener z elementami podrzędnymi, wygeneruj listę za pomocą pętli i zastosuj styl do
> wyniku poprzez oddzielne atrybuty.

## Kontener i jego elementy podrzędne

`section = root.section(...)` tworzy kontener. Wywołanie `section.h2(...)`
dodaje jego nagłówek; `section.ul()` dodaje jego listę. Zwrócony `items` pozwala ci dodawać elementy podrzędne wewnątrz tej listy.

W Inspectorze otwórz Source: nagłówek i lista należą do sekcji; trzy elementy listy należą do listy.

## Jedna deklaracja, trzy elementy

Pętla wywołuje `items.li(name)` raz dla każdej nazwy. Dodaj kolejną nazwę i przeładuj: otrzymasz kolejny element listy bez kolejnej deklaracji.

Pętla tworzy Source podczas tworzenia strony. Nie obserwuje późniejszych zmian Data takich jak powiązania z poprzedniej lekcji.

## Style jako atrybuty

W sekcji, `padding` zapewnia wewnętrzne odstępy, `border_radius` zaokrągla rogi i `background` daje grupie widoczną powierzchnię. Na nagłówku,
`color` zmienia tylko tytuł. Gramlot tłumaczy te atrybuty na CSS.

Spróbuj zmienić kolor nagłówka z `steelblue` na `seagreen`. Przeładuj i sprawdź, czy lista zachowuje własny kolor tekstu.

## Porównaj przykład i kod obok siebie

Przeciągnij etykietę karty Przykład, Objaśnienie lub Kod z paska, aby otworzyć ten panel w oknie zmiennoprzecinkowym. Przesuń okno za jego pasek tytułu i zmień jego rozmiar z jego rogu, aby ułożyć przykład obok tych instrukcji lub jego kod.

Zamknij okno zmiennoprzecinkowe za pomocą **×** aby zwrócić ten sam panel do jego karty. Odłączanie i dokowanie zachowują stan uruchomionego przykładu.

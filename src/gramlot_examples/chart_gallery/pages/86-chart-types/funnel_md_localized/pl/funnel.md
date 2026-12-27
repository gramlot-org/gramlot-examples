# Lejek

Pokaż etapy potoku sprzedaży jako lejek.

## Spróbuj

Edytuj liczbę w kolumnie **Oferty** : kliknij dwukrotnie komórkę, wpisz, naciśnij Enter. Lejek jest ponownie rysowany z nową szerokością. Opróżnij komórkę: ten etap znika z lejka; nigdy nie jest rysowany jako zero. Wpisz `0` aby narysować zero.

Etapy zachowują porządek wierszy. Wykres ich nie sortuje.

## Przeczytaj deklaracje

- `frameGrid(storepath='.rows', rowMode='values')` i `chartFunnel(storepath='.rows', rowMode='values')` przeczytaj tę samą Torbę Danych. Edycja komórki zapisuje tę Torbę i oba są ponownie rysowane.
- `chartFunnel` przyjmuje `captionField` jako nazwę etapu i jedną miarę: `measure='deals'` ją nazywa.
- `seriesOptions='^.options'` zawiera podpis miary (`Deals`) wyświetlany w etykiecie narzędzia.
- Wartość ujemna to błąd wyświetlany w obszarze wykresu.
- Tylko silnik ECharts rysuje lejek.

## Czego to uczy

Typ wykresu zmienia sposób rysowania tych samych wierszy. Dane, siatka i wiązania pozostają takie same.

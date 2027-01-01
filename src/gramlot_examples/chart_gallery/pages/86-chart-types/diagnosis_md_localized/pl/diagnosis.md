# Gdy nie można narysować wykresu

Usuń kolumnę, której wymaga wykres, i sprawdź, co ją zastąpi.

## Spróbuj

Ustaw **Kolumna zamknięcia** na Brak. Świecznik wymaga czterech miar: zamiast wykresu pojawia się komunikat, że otrzymał trzy. Naciśnij **Więcej informacji**: okno dialogowe pokazuje, co jest nie tak, czego się spodziewano, co otrzymano i jak to naprawić, a następnie wyświetla kolumny odczytywane przez świecznik.

Ustaw **Miary słupków** na Brak. Wykres słupkowy bez miar nic nie rysuje, więc o tym powiadamia.

Ustaw **Kolumna zamknięcia** na Wolumen. Wykres jest rysowany ponownie: element sprawdza tylko, czy każda rola ma kolumnę, a nie co oznacza kolumna.

## Przeczytaj deklaracje

- `chartCandlestick(open=…, high=…, low=…, close='^.close')`: każda miara to jej własny atrybut. Tutaj `close` następuje ścieżka danych, więc zaznaczenie ją zmienia.
- `chartBar(measures='^.measures')`: lista miar oddzielona przecinkami.
- `filteringSelect(value='^.closeChoice', values='^.closeValues', separator='|')`: pole przechowuje kod. Kod nie może być pusty, dlatego Brak ma kod `none`. `dataFormula` zapisuje pusty ciąg w `.close` dla `none`. Separator `|` zachowuje `open,close` jako jeden kod.
- Konstruktor odrzuca element bez wymaganego atrybutu. Wartość, która przybywa w czasie wykonywania, taka jak pusta `close`, jest sprawdzana podczas rysowania wykresu.
- Komunikat o błędzie ma czerwoną ikonę; komunikat tylko informacyjny, taki jak brak danych do wyświetlenia, ma szarą.

## Co nas to uczy

Wykres, który nie jest rysowany, zawsze wyjaśnia dlaczego. Wyjaśnienie pochodzi ze składni, którą deklaruje każdy typ wykresu.

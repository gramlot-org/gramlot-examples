# Sankey

Pokaż miesięczny budżet jako przepływy między węzłami.

## Spróbuj

Zmień **Kwotę**. Łącze się rozszerza lub zwęża. Zmień nazwę **Na** wartość: węzeł zostaje przemianowany lub pojawia się nowy węzeł.

Utwórz pętlę, na przykład ustaw **Na** wiersza na `Savings` → `Pension` na `Salary`. Obszar wykresu pokazuje błąd podczas nadawania nazwy cyklowi. Cofnij zmianę, a wykres powraca.

Wyzeruj kwotę: to łącze jest pomijane, nigdy nie rysowane jako zero.

## Przeczytaj deklaracje

- `captionField='source'` to pochodzenie łącza i `secondCaptionField='target'` jego miejsce docelowe. Jedyna miara `amount` to jego szerokość.
- Węzły to odrębne nazwy znalezione w obu kolumnach. Nie są zadeklarowane nigdzie indziej.
- Cykl nie może być rysowany przez sankey. Wykres zamiast tego go raportuje, zamiast pozostać pusty.
- Kwota ujemna to również błąd.
- Tylko silnik ECharts rysuje sankey.

## Co to uczy

Wykres można zbudować z wierszy opisujących relacje. Siatka edytuje relacje, a wykres wyprowadza węzły.

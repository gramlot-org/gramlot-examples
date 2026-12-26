# Wykres słoneczny

Prezentuj budżet firmy, dział > zespół > pozycja kosztów, jako koncentryczne pierścienie.

## Spróbuj

Wybierz rodzica w selektorze. Siatka pokazuje dzieci tego rodzica. Edytuj **Kwotę** pozycji kosztów: jej łuk i łuki każdego rodzica powyżej niej się zmieniają.

Wyzeruj kwotę: ta pozycja kosztów zostaje pominięta. Zespół, którego wszystkie pozycje są puste, również zostaje pominięty.

Wybierz **Inżynieria** i wpisz kwotę w wierszu zespołu. Obszar wykresu pokazuje błąd z nazwą zespołu: wartość rodzica to suma jego dzieci, więc rodzic nie może zawierać miary. Wyczyść komórkę i wykres powraca.

Kliknij łuk, aby się w niego przybliżyć. Kliknij środek, aby wrócić.

## Przeczytaj deklaracje

- `rowMode='attributes'` jest wymagane. Każdy węzeł zawiera `name` i `amount` jako atrybuty. `rowMode='values'` pokazuje błąd.
- Węzeł, którego wartość to Bag, jest rodzicem, a jego zagnieżdżone węzły to jego dzieci, na dowolnej głębokości. Każdy inny węzeł to liść.
- `measure='amount'` określa jedną miarę. Tylko liście ją zawierają. Liść ujemny pokazuje błąd.
- Węzły najwyższego poziomu otrzymują po jednym kolorze, a ich potomkowie go dziedziczą. Najwyższy poziom to pierwszy pierścień, środek zawiera pierwiastek.
- Wykres czyta całą zagnieżdżoną Bag. Zmiana na dowolnej głębokości go przerysuje.
- Tylko silnik ECharts rysuje wykres słoneczny.

## O czym to uczy

Ten sam zagnieżdżony Bag rysuje mapę drzewa lub wykres słoneczny: zmienia się tylko element, `chartTreemap` lub `chartSunburst`. Hierarchia należy do danych, a nie do wykresu.

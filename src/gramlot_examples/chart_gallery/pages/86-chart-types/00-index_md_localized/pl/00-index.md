# Wykresy · Typy wartości i wykresów

> **Co się nauczysz** — Pokaż jedną wartość lub kształt danych inny niż wiersze za pomocą elementu wykresu, który ma własne parametry.

## Zacznij tutaj

- **Mierniki:** jedna wartość na tarczy igłowej, pierścieniu postępu lub łuku półkola. Zmień wartość, zakres, progi, maskę i prezentację, a obserwuj, jak te same dane napędzają każdy miernik.
- **Lejek:** etapy potoku w jednej mierze, w kolejności wierszy.
- **Radar:** jeden wielokąt na wiersz, jedna oś na miarę.
- **Współrzędne równoległe:** jedna polilinia na wiersz, jedna oś pionowa na miarę.
- **Mapa cieplna:** dwie kategorie i jedna miara jako kolor komórki.
- **Sankey:** łącza ze kolumny źródłowej do kolumny docelowej z wykrywaniem cykli.
- **Wykres świecowy:** jedna świeca na wiersz z wartości otwarcia, maksimum, minimum i zamknięcia.
- **Wykres pudełkowy:** jedno pudełko na wiersz z wartości min, q1, mediany, q3 i max.
- **Mapa drzewa:** zagnieżdżony Bag departamentu, zespołu i pozycji kosztów jako zagnieżdżone prostokąty z zagłębianiem.
- **Wykres słoneczny:** ten sam zagnieżdżony Bag jako koncentryczne pierścienie.
- **Gdy wykres nie może być narysowany:** usuń kolumnę, której potrzebuje wykres, i przeczytaj powiadomienie, które ją zastępuje, zawierające Więcej informacji.

Dziewięć stron wykresów używa jednego elementu na typ wykresu, takiego jak `chartFunnel` lub `chartCandlestick` (silnik ECharts). Każdy element to `chartView` ze stałą `chartType`; jego atrybuty to kolumny, które typ odczytuje, a brakująca zostaje odrzucona przez Konstruktor. Każda strona umieszcza edytowalną siatkę obok wykresu na tym samym Data Bag, więc edycja komórki aktualizuje wykres. Mapa drzewa i wykres słoneczny odczytują zagnieżdżony Bag z `rowMode='attributes'`.

## Jak miernik różni się od elementów wykresu

Elementy wykresu, `chartView` i `chartPane` rysują wiersze magazynu. Miernik rysuje dane, na które wskazują: wartość węzła to wartość zapisana jako wskaźnik Data taki jak `^.cpu.load` lub `^.cpu.load?percent`. Nic nie pisze z powrotem.

Ta rodzina jest eksperymentalna. Wszystko tutaj znajduje się w `charts` kolekcji rdzenia, którą serwer udostępnia każdej stronie.

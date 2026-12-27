# Pojedynczy wybór: jeden kod lub poszczególne flagi

Zamówienie potrzebuje jedną metodę dostawy. Wybierz **Express**. Jego podpis jest czytelny dla klienta, podczas gdy pole przechowuje kod `express`. Użyj tej grupy, gdy reszta aplikacji potrzebuje jednej wartości dla rekordu, filtru lub polecenia.

Teraz wybierz **Koperta** w grupie opakowań. Porównaj dwie flagi: koperta staje się prawdziwa, a pudełko staje się fałszywe. Kod dostawy pozostaje niezmieniony. Poszczególne przyciski radiowe sprawdzają się w modelu, który już ma oddzielne pola logiczne i wymaga wzajemnego wykluczenia w obrębie grupy.

Dla nowego rekordu z pojedynczą kolumną dostawy użyj grupy o wartości kodu bezpośrednio. Budowanie flag i napisanie kontrolera do przetłumaczenia ich z powrotem na jeden kod byłoby duplikacją pracy widżetu.

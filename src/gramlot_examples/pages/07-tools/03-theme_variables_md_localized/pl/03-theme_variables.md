# Zmienne CSS motywu

Użyj wyszukiwania na pasku narzędzi, aby filtrować według ścieżki zmiennej lub wartości. Rozwiń pasującą grupę, aby wyświetlić pełną nazwę właściwości CSS i obliczoną wartość w głównym elemencie strony. Zmiana motywu Galerii lub schematu kolorów aktualizuje wartości, zachowując rozwinięte grupy.

**Deklaracje o określonym zakresie** wykazuje właściwości bez obliczonej wartości w głównym elemencie strony. Jego gałęzie identyfikują arkusz stylów, otaczające reguły CSS i selektor. Wartość w tej gałęzi to deklaracja CSS.

Katalog zmiennych dostarcza ścieżki grupy. Towarzyszący manifest metadanych dostarcza napisów, ikon i kolorów napisów. Na przykład gałąź o identyfikatorze `Material` pojawia się jako **Material Design**. Rozwiń **System → Kolory systemu → Podstawowy** aby wyświetlić napis kolorowy bieżącym motywem.

Kliknij dwukrotnie **Wartość** komórkę lub skup ją i naciśnij **F2**. Typ manifestu wybiera selektor kolorów dla kolorów szesnastkowych sześciocyfrowych, suwak dla nieprzezroczystości numerycznej, listę dla wyborów zadeklarowanych, sugestie jednostek dla prostych pomiarów oraz pole tekstowe dla wyrażeń CSS. Naciśnij Enter, aby potwierdzić edycję tekstu. Podgląd aktualizuje główny element strony lub indywidualną deklarację o określonym zakresie. Przeładuj, aby przywrócić oryginalne wartości motywu.

Strona używa standardu `cssVariableEditor` z **Gramlot → systools**. Pomiń `variables` dla całego motywu, przekaż `variables=["--gramlot-border-width"]` tylko dla szerokości obramowania lub powiąż `variables="^.names"` z listą. Pusta lista nie wyświetla żadnych wierszy.

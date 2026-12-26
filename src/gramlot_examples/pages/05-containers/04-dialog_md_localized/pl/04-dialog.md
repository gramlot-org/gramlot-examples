# Dialog: edycja modalna

**Spróbuj tego:** Otwórz dialog i spróbuj licznika w tle: jest zablokowany, dopóki nie zamkniesz dialogu. Edytuj tytuł, zamknij i otwórz ponownie: wersja robocza zostaje zachowana.

1. Otwórz dialog i edytuj **Tytuł**. Strona i okno wiążą się z tym samym `workspace.title`.
2. Spróbuj **Tytuł wielkimi literami** na górnym pasku narzędzi. Zapisuje Data; powiązania aktualizują oba widoki.
3. Przesuń, zmień rozmiar, zwiń lub zmaksymalizuj okno, a następnie je przywróć. Dialog pozostaje modalny nawet po zwinięciu. Licznika w tle nie można używać, dopóki go nie zamkniesz.
4. Zamknij za pomocą **Gotowe** lub × i otwórz ponownie. Zamknięcie zmienia `workspace.open`; zachowuje Source i wersję roboczą.

Przykładowe dane pochodzą z `04-dialog_data.tytx`. Towarzyszący Bag również inicjuje licznik demonstracyjny na zero. Wyświetlanie licznika używa `"^.clicks"` z `mask="Background clicks: {}"`; wyrażenia wskaźnikowe należą do atrybutów, a nie tekstu węzła. Kliknięcie przycisku zapisuje tylko lokalne Data. W tym przykładzie edukacyjnym nie ma operacji zapisu ani trwałości serwera.

Okno eksponuje `window.frame.top`, `.center` i `.bottom`: pasek narzędzi na górze, formularz na środku i wyrównane do prawej polecenie Gotowe poniżej. Wszystkie pozostają tymi samymi komponentami w całym procesie obsługi okna.

Przenoszenie, zmiana rozmiaru, zwinięcie i maksymalizacja są tutaj wyraźnie włączone; domyślne ustawienia dialogu pozostają wyłączone.


**Trzy regiony paska narzędzi:** okno posiada jeden `framePane`. Jego lewy region zawiera pionowy pasek narzędzi ikon, górny region zawiera główny pasek narzędzi, a dolny region zawiera akcje zamknięcia lub Zapisz/Anuluj. Centrum zawiera pola edytowalne. Spróbuj polecenia z lewej strony i obserwuj tę samą aktualizację Data na środku; zmiana kierunku paska narzędzi zmienia prezentację, a nie własność polecenia.

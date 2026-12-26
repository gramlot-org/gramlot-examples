# Pływające okno: utrzymanie strony w użytecznym stanie

**Spróbuj tego:** Otwórz pływające okno, następnie użyj licznika w tle. Oba pozostają użyteczne. Edytuj tytuł i obserwuj aktualizację strony; zamknij i otwórz ponownie, aby zachować ten sam szkic.

1. Otwórz pływające okno i edytuj **Tytuł**. Strona i okno wiążą się z tym samym `workspace.title`.
2. Spróbuj **Tytuł wielkimi literami** w górnym pasku narzędzi. Zapisuje Data; powiązania aktualizują oba widoki.
3. Przesuń, zmień rozmiar, zwiń lub zmaksymalizuj okno, a następnie przywróć je. Pływające okno nie jest modalne: licznik w tle pozostaje użyteczny, nawet podczas edycji lub zwijania okna.
4. Zamknij za pomocą **Gotowe** lub × i otwórz ponownie. Zamknięcie zmienia `workspace.open`; zachowuje Source i szkic.

Przykładowe dane pochodzą z `05-floating_data.tytx`. Towarzyszący Bag również inicjuje licznik demonstracyjny na zero. Wyświetlanie licznika używa `"^.clicks"` z `mask="Background clicks: {}"`; wyrażenia wskaźników należą do atrybutów, nie do tekstu węzła. Kliknięcie przycisku zapisuje tylko lokalne Data. W tym przykładzie edukacyjnym nie ma operacji zapisu ani trwałości serwera.

Okno udostępnia `window.frame.top`, `.center` oraz `.bottom`: pasek narzędzi u góry, formularz na środku i wyrównane do prawej polecenie Gotowe poniżej. Wszystko pozostaje tymi samymi komponentami w całej operacji okna.

Przenoszenie, zmiana rozmiaru i zwijanie są domyślnie włączone dla floatingPane; maksymalizacja jest jawnie włączona tutaj.


**Trzy regiony paska narzędzi:** okno jest właścicielem jednego `framePane`. Jego lewy region zawiera pionowy pasek ikon, górny region zawiera główny pasek narzędzi, a dolny region zawiera akcje zamykania lub Zapisz/Anuluj. Centrum zawiera pola do edycji. Spróbuj polecenia z lewej strony i obserwuj tę samą aktualizację Data na środku; zmiana kierunku paska narzędzi zmienia prezentację, nie własność polecenia.

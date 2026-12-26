# Edytor HTML

**Spróbuj tego:** Edytuj kod, a następnie przełącz się na Podgląd i Tekst sformatowany. Trzy widoki współdzielą jeden szkic; Podgląd wyświetla HTML bez uruchamiania jego skryptów.

`codeMirror`, `htmlPreview` i `htmlEditor` powiąż do tego samego ciągu HTML w Data. Podgląd używa sandboxowanego iframe bez wykonania skryptu. Jodit edytuje body; zawartość head, atrybuty dokumentu i chronione bloki body przetrwają edycję wizualną. Bloki chronione muszą być zmieniane w Code. Edycje sformatowane używają serializacji DOM, dlatego formatowanie źródła HTML może się zmienić. Żaden widok nie wykonuje Python lub JavaScript.

**Przykładowe dane:** `03-html_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjalizują stan interfejsu użytkownika; powiązania obsługują późniejsze edycje.

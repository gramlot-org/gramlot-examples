# Typst i PDF

**Spróbuj tego:** Edytuj przykładowy dokument i sprawdź jego podgląd, a następnie wygeneruj plik PDF. Kompilacja odbywa się lokalnie; ten przykład korzysta z wbudowanych czcionek i bez zewnętrznych dołączeń.

CodeMirror i `typstPreview` współdzielą ten sam ciąg Data. Opcjonalny `typst`
zbiór zawiera przeglądarkę Worker, kompilator/renderer WASM i czcionki lokalne. Jest poza standardowym zestawem, dlatego ta strona deklaruje go w `gramlots`
(`gramlot.collections.typst` w Pythonie, `@gramlot/gramlot/collections/typst` w JavaScript); strony, które go nie deklarują, nigdy nie ładują kompilatora. Source i podgląd znajdują się obok siebie na szerokim ekranie i układają się na wąskim. SVG i PDF pochodzą z bieżącego projektu; błąd składni wyłącza pobieranie i wyświetla diagnostykę kompilatora. Tę samą stronę można wyeksportować do użytku bezserwerowego.

Pierwszy port obsługuje dokumenty samodzielne, bez dołączeń systemu plików lub pakietów zdalnych. Kompilacja przeglądarki używa Typst 0.14.2; gramatyka edytora obsługuje syntaktykę 0.15, więc nowsza konstrukcja może być wyróżniona, ale odrzucona przez kompilator. IDE dodaje karty Code i Preview do `.typ` dokumentów; zapisywanie nadal zapisuje tylko źródło poprzez istniejącą bramę zdalnej edycji.

**Przykładowe dane:** `05-typst_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScript. Domyślne ustawienia interfejsu inicjują stan interfejsu użytkownika; wiązania obsługują później edycje.

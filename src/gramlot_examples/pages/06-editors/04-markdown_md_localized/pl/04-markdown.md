# Edytor Markdown

**Spróbuj tego:** Edytuj nagłówek i porównaj widoki Kod, Podgląd i Tekst sformatowany. Widoki współdzielą ten sam Markdown; użyj Kodu do złożonych bloków.

`codeMirror`, `markdownPreview` i `markdownEditor` powiąż z jednym ciągiem Markdown. ProseMirror obsługuje bloki edytowalne i udostępnia opcje Pogrubienie, Kursywa, Kod, Cofnij i Ponów. Tabele, osadzony HTML, przekreślenie i bloki list zadań zachowują swoje źródło jako bloki nieprzezroczyste; użyj Kodu, aby je edytować. Dokumenty z frontmatter'em lub definicjami referencyjnymi są zachowywane jako jeden blok. Obsługiwana składnia jest normalizowana po bogatej edycji. Cofnięcie do stanu początkowego przywraca oryginalne źródło dokładnie.

Podgląd renderuje Markdown przy użyciu markdown-it z wyłączonym HTML wewnątrz izolowanej ramki iframe. Nie wykonuje skryptów strony. W IDE opcje Zapisz/Przywróć i zapis z klawiatury operują na tym samym dokumencie, a historia podąża za aktywnym widokiem.

Włącz **Zezwól na osadzony HTML** aby renderować HTML osadzony w podglądzie Markdown. Jest wyłączony domyślnie. Włączone wyjście jest oczyszczane w celu usunięcia skryptów i programów obsługi zdarzeń oraz nadal używa izolowanej ramki iframe. Tekst sformatowany zachowuje oryginalny HTML jako bloki źródłowe; edytuj ich znaczniki w Kodzie. Przełączanie tej opcji nie zmienia dokumentu ani nie resetuje historii cofania.

**Przykładowe dane:** `04-markdown_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan UI; powiązania obsługują późniejsze edycje.

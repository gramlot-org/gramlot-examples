# Potwierdzaj i docelowe akcje

**Spróbuj tego:** Uruchom akcję bezpośrednio, a następnie z potwierdzeniem. Anuluj pytanie, aby pozostawić wynik niezmieniony; przykłady referencyjne przekazują istniejący węzeł Source.

Wpisz nazwę w **Odbiorca**, włącz **Zapytaj przed uruchomieniem** i wybierz **Kontroler warunkowy**. Zarówno tytuł, jak i pytanie używają tej nazwy. Potwierdź, aby wyświetlić powitanie, lub anuluj, aby zachować poprzedni wynik.

To samo powitanie uruchamia się natychmiast, po pytaniu lub po zebraniu nazwy. Przełącz **Zapytaj przed uruchomieniem** wyłącz i włącz, aby zobaczyć, kiedy pojawia się pytanie. Następnie przekaż akapit do kontrolera jako referencję Source i przeczytaj jego element DOM.

**Używa:** Source, Data, przycisków, akcji wbudowanych, nazwanych kontrolerów, natywnego zapytania i lokalnych referencji. Brak punktów końcowych ani referencji między ramkami. To ponownie odwiedza wcześniejszą lekcję przycisków z dodatkami z wersji 0.2.18.

**Spróbuj:** wybierz **Poproś o nazwę**, wpisz Grace i potwierdź. Wynik staje się Hello Grace; Anulowanie zachowuje stary wynik. Wyłącz pole wyboru: oba warunkowe przyciski uruchamiają się natychmiast. Włącz je: czekają na potwierdzenie. **Pola warunkowe** stosuje ten sam wybór do okna dialogowego z polem.

<details>
<summary>Więcej szczegółów</summary>

`action` to małe wyrażenie JavaScript na przycisku. `ask` należy do tej akcji; `_ask` należy do jej zagnieżdżonego kontrolera. Formy łańcuchowe używają `_ask_if`. Forma słownika używa `_if` aby pominąć okno dialogowe, gdy jest fałszywe. Te wbudowane warunki/akcje wymagają permisywnej CSP galerii; metody nazwanych kontrolerów pozostają zwykłym wyborem dla zachowań wielokrotnego użytku.

Starsze `askIf` nie jest warunkiem pominięcia: `askIf="false"` samodzielnie nadal pyta. Dedykowany przycisk demonstruje tę różnicę. Warunki oparte na modyfikatorach `askOn`/`skipOn` nie są obsługiwane. Użyj `_ask_if`, lub słownika `_if`, gdy fałszywy warunek musi uruchomić się bez pytania.

Oba przyciski przekazują `target=target`, a każdy kontroler otrzymuje aktywny węzeł Source. Pierwszy kontroler zmienia akapit poprzez Source. Drugi kontroler uzyskuje wyrenderowany element z `gramlot.dom.getDomNode(target)` i odczytuje jego nazwę tagu. Żaden nie wymaga wyszukiwania identyfikatora aplikacji. Te referencje pozostają lokalne dla strony i nie mogą być wysyłane jako ładunki RPC ani między ramkami.

**Ćwiczenie:** zmień początkową nazwę na Linus i wyłącz pole wyboru. **Wynik:** formanty warunkowe używają Linusa bez otwierania okna dialogowego; nie miało miejsca zbieranie pól.

**Przykładowe dane:** `02-actions_ask_references_data.tytx` dostarcza wstępny Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan interfejsu użytkownika; powiązania obsługują późniejsze edycje.

</details>

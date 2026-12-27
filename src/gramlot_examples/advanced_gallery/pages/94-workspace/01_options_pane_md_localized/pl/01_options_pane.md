# Zachowaj szkic podczas przeglądania ustawień

1. Otwórz **Ustawienia** za pomocą ikony koła zębatego tuż przed **Szczegóły**. W **Ogólne**, zamień Alex na swoją nazwę wyświetlaną.
2. Rozwiń **Połączenia** i wybierz **Proxy**. Wciśnij Enter `proxy.example.org`. Z klawiatury skup się na Połączenia, naciśnij Strzałkę w prawo, aby ją rozwinąć, ponownie Strzałkę w prawo, aby dotrzeć do Proxy, a następnie Enter.
3. Wróć do **Ogólne**. Twoja nazwa wciąż tam jest. Ustaw model w **LLM** i gałąź w **Repozytorium**. Zamknij Ustawienia i otwórz **Szczegóły** aby zobaczyć hosta proxy obok zaktualizowanego profilu.
4. Przeciągnij dzielnik, aby zmienić rozmiar drzewa. Rozwiń **Wygląd** i wybierz **Motyw**, **Styl** lub **Widgety**. Zawęź okno, a nawigacja przesunie się ponad edytor.
5. Otwórz **Szczegóły**. Przełącz się z **Połączenie** na **Gałąź** aby zobaczyć ogólne OptionPane z niezależną nawigacją.

## Jak działa wybór

Każde wywołanie `section(path, title)` dodaje wpis drzewa i zwraca panel zawartości. Zadeklaruj `connections` przed `connections.proxy`. Drzewo zapisuje wybraną ścieżkę do `.selectedPath`. Stos odczytuje ją jako `selectedPage` i wyświetla pasujący panel. Ukryte edytory pozostają zainstalowane. Podgląd odczytuje te same powiązania względne co dane wejściowe.

IndexPage przekazuje **SettingsPane** do metody settings strony. Zadeklaruj tylko sekcje specyficzne dla twojej aplikacji. Gramlot dodaje **Wygląd** na koniec, w tym odziedziczone **Motyw**, **Styl** i **Widżety** podsekcje podrzędne. Wywołanie metody ustawień nadrzędnych lub dodanie samodzielnie Appearance powieliłoby tę pracę.

**Szczegóły** używa **OptionsPane** bezpośrednio. Wyświetla tylko zadeklarowane sekcje. Jego własna `connectionPreview` datapath utrzymuje wybór niezależnie od Settings. Pola tylko do odczytu używają wskaźników bezwzględnych, takich jak `^index.proxy` aby śledzić zmiany w obszarze roboczym.

Przykładowy profil znajduje się na stronie Data. Nie wykonuje żadnych żądań do repozytorium ani modelu. Aplikacja dostarcza własną operację zapisywania i przechowuje dane uwierzytelniające na serwerze.

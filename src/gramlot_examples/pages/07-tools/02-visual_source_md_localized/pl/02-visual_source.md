# Edytor wizualny

## Wypróbuj

Otwórz **Przykłady → Narzędzia → Edytor wizualny**. To jest narzędzie na pełną stronę.

1. Otwórz **Katalog**, wybierz **Gramlot**, wyszukaj `tabContainer`, a następnie przeciągnij na `pageRoot` w Source.
   Pasek narzędzi przeszukuje jeden korzeń naraz. Wybierz **HTML** lub **SVG** aby ponownie użyć
   zapytania tam. Aby narysować okrąg, przeciągnij `svg` na `pageRoot` i `circle` na ten węzeł SVG.
2. Upuść `formlet` na nowy kontener. Wprowadź wymagany tytuł karty i wybierz **Wstaw**.
3. Wybierz formlet. W **Właściwości → Kontener**, zmień jego tytuł lub pageName.
   Pozostałe karty właściwości obejmują style, zachowanie i walidację. Zmiany aktualizują Source.
4. Dodaj pole tekstowe. Kliknij je w podglądzie, aby je wybrać, i wpisz normalnie;
   przyciski poleceń i łącza można zaznaczyć bez wykonywania ich akcji.
5. Odłącz region paska bocznego za pomocą jego ikony; zamknij jego okno pływające, aby ponownie go zadokować.
   Source, Data, powiązania i instancje wejścia pozostają takie same.
6. Pobierz lub skopiuj Source, wybierz Nowy, a następnie otwórz zapisany `.grmlt`.
   Nieprawidłowe pliki pozostawiają bieżący projekt niezmieniony.

Drzewo Source sprawdza pageRoot; drzewo Data sprawdza rzeczywiste dane strony, z wyłączeniem zarezerwowanych `__editor` stan. Oba mają natywne wyszukiwanie drzewa. Niepusty `data_root` / `dataRoot` ogranicza edytor do konkretnej Bag danych.

## Przeczytaj kod

Python i JavaScript każdy składają się `VisualEditor` w jednej głównej metodzie i udostępniają
`SourceImport` poprzez wspólną umowę przesyłania. Środowisko dostarcza kolekcje. Zachowanie wielokrotnego użytku to `VisualEditorLogic`, a nie zduplikowany kod strony. Metadane widżetu i elementu nadrzędnego dostarczają formularze właściwości. Tylko wymagane parametry wstawiania monitują przed utworzeniem; opcjonalne parametry pozostają edytowalne później.

Pobierz i Skopiuj Source zawierają ten sam `.grmlt` dokument: blok pageRoot Source, a następnie blok danych strony, gdy dane nie są puste. Wykluczają stan interfejsu użytkownika, kolekcje, nazwaną logikę i `__editor`. Nowy czyści edytowany dokument i jego dane, zachowując kontrole edytora. Otwórz akceptuje `.grmlt` plik o rozmiarze do 5 MiB i zastępuje Source i dane strony. Otwieraj tylko zaufane Source, ponieważ jego zachowanie może się wykonywać.

## Opcjonalny kod i czat

Host może skonfigurować dokument Python lub JavaScript i dołączyć panel Code. Zmiany pozostają w wersji roboczej do momentu jawnego zapisania. Kontrola wersji i sprawdzenie składni chronią przed nadpisaniem zmienionego pliku. Podgląd uruchamia zapisaną Page.main; nie instaluje docelowych punktów końcowych ani towarzyszącej Logic. Zwykła galeria nie ma skonfigurowanego pliku i nie umożliwia zdalnej edycji.

Opcjonalny program uruchamiający czat Python składa ten sam edytor z ChatPane. Konfiguracja dostawcy jest dostarczana osobno; czat edytuje wersję roboczą, nigdy nie zapisuje niejawnie.

## Granice

Przeniesienie gałęzi Source przebudowuje tę przesunięty element sterujący; odłączenie panelu tylko przenosi jego DOM. Korzeń nie może się poruszać, cykle i niezgodne miejsca docelowe są odrzucane. Węzły wspierane resolwerem nie mogą być przenoszone. Cofanie/ponawianie i zmiana kolejności elementów równorzędnych nie zostały zaimplementowane. Edytory właściwości skalarnych/wyliczeniowych nie obejmują każdego typu obiektu/wywołania zwrotnego. Nieobsługiwane wartości są zachowywane, nie są dyskretnie konwertowane. Atrybuty HTML bez metadanych ujawniają typowe style i zawartość tekstową; nie jest to kompletne IDE HTML.

Automatyczne skalowanie dolnego regionu WebKit pozostaje znaną wadą układu. Przesyłanie Worker z pochodzenia pliku również zachowuje udokumentowane ograniczenie odczytywania plików WebKit. Eksport pliku Chromium i WebKit przez HTTP używają udostępnionej przesyłania bez alternatywnego rozwiązania.

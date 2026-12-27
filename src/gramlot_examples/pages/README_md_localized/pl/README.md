# Przykłady Gramlot

Naucz się obecnego frameworka, budując jeden koncept na raz: Source, Data, HTML/SVG, komponenty wejściowe, wiązanie danych, zachowanie i kontenery. Kolejność lekcji wynika z wymagań edukacyjnych, a nie chronologii wydania.

## Trasa przez lekcje

| Temat | Zacznij tutaj |
| --- | --- |
| [HTML i SVG](00-html_svg/README.md) | Znaczniki HTML i SVG deklarowane poprzez Source. |
| [Pola i widgety wejściowe](01-inputs/README.md) | Bogatsze pola, wartości typowane i wspólna walidacja. |
| [Data i wiązania](02-binding/README.md) | Ścieżki, wartości domyślne i reaktywne. |
| [Logika, akcje i zdarzenia](03-controllers/README.md) | Formuły, logika i zdarzenia. |
| [RPC i wymiana danych](04-rpc/README.md) | Wywołania serwera, zdalne Source i leniwe Data. |
| [Kontenery i układ](05-containers/README.md) | Regiony, karty, okna i obszary robocze tray. |
| [Menu i paski narzędzi](05-menus/README.md) | Jedna hierarchia poleceń, kilka prezentacji. |
| [Siatka](05-grid/README.md) | Przykłady progresywnej siatki Bag, od podstawowych kolumn do kompletnego FrameGrid. |
| [Edytory dokumentów i kodu](06-editors/README.md) | Zawartość dokumentu, edycja i podglądy. |
| [Narzędzia](07-tools/README.md) | Inspekcja i tworzenie Source; Python zawiera przykładowe IDE. |
| [Grouplets](09-grouplets/README.md) | Zdalne fragmenty, oddzielne instancje i zagnieżdżona zawartość. |
| [Kompozycja i ponowne użycie](08-composition/README.md) | Ponowne użycie małych pomocników w różnych ścieżkach danych. |
| [Czas rzeczywisty](10-realtime/README.md) | Próbki strumieniowe i analiza mikrofonu w Data i wykresach (demo, wymienione w sekcji Real-time, serwer i demony AI). |

Nawigacja grupuje te tematy w korzeniu: Podstawy, Pola i wejścia, Data, logika i RPC, Kontenery i układ, Ikony i paski narzędzi, Siatka, Wykresy, Edytory i narzędzia, Kompozycja, a następnie demo.

Każda lekcja mówi, co obserwować i zawiera kompletne źródło Python i JavaScript. Zacznij od małego przykładu, zmień jedną wartość, a następnie porównaj widoczny wynik z Source i Data. Ten sam koncept może pojawić się w bogatszej kompozycji.

## Uruchom tutaj przykład

Przeczytaj lekcję, a następnie użyj jej wbudowanego placu zabaw Gramlot. Otwórz go w osobnej karcie, aby uzyskać szerszą przestrzeń roboczą. Przycisk Inspector udostępnia jego Data i Source. Kompilacja dokumentacji eksportuje rzeczywiste moduły JavaScript Page/Logic poprzez standardowy eksporter bez serwera; nie wykonuje serwera internetowego Python wewnątrz Read the Docs. Jego źródło Python pokazuje równoważne deklaracje autorskie.

Użyj lokalnej galerii Python dla punktów końcowych Python, funkcji systemu plików i przykładów wymagających aktywnego hosta Python. Browser Worker może wykonywać własne wyeksportowane procedury obsługi JavaScript; nie zapewnia magazynu sekretów ani połączenia z bazą danych.

## Użyj galerii

Wybierz lekcję w drzewie nawigacji. **Przykład** pokazuje uruchomioną stronę;
**Opis** opisuje co spróbować. **Kod** pokazuje źródło autorskie. Przeciągnij etykietę jego karty poza pas, aby czytać źródło w pływającym oknie. W **Ustawienia → Wygląd → Styl**, porównaj Standard, Blueprint i Pillow. Zmiana motywu podstawowego zachowuje wprowadzone dane.

Zamknięcie regionu lub zmiana kart zachowuje elementy sterujące zgodnie z umową kontenera będącego właścicielem. Semantyka Zapisz/Anuluj aplikacji pozostaje logiką aplikacji.

## Wyszukaj komponent lub rozszerz strukturę

Zobacz [listę kontrolną pokrycia funkcji](../../../docs/035-feature-coverage.md) dla tego, co lekcje nauczają, co jest tylko używane i co wciąż brakuje. Obecność w katalogu nie stanowi dowodu, że przykład jest prosty lub w pełni przetestowany.

- [Referencja widżetu i parametru](https://gramlot.readthedocs.io/en/latest/docs/public/345-widget-reference.html): deklaracje, wartości domyślne, powiązania i kolekcje.
- [Komponenty i kolekcje](https://gramlot.readthedocs.io/en/latest/docs/public/340-components-and-collections-guide.html): definicje JS, wygenerowane deskryptory Python, zasoby i zastąpienia.
- [Menu, paski narzędzi, ramki i okna](https://gramlot.readthedocs.io/en/latest/docs/public/350-menus-toolbars-and-windows.html): polecenia współdzielone i kompozycja okna.
- [Motywy i CSS](https://gramlot.readthedocs.io/en/latest/docs/public/096-themes-and-css.html): gęstość, paleta, etykiety i tokeny współdzielone.

Użyj pasujących pakietów core, examples i host przy porównywaniu lokalnej instalacji z tym podręcznikiem. Historyczne zapisy inżynieryjne nie są ścieżką edukacyjną.

## Konfiguracja i użycie

Podręcznik [serwera Python](https://gramlot-py-server.readthedocs.io/en/latest/)
i [podręcznik serwera JavaScript](https://gramlot-js-server.readthedocs.io/en/latest/)
posiadają instalację i uruchamianie. Ten pakiet dostarcza strony, galerię i katalog, i zależy od rdzenia Gramlot; nie zawiera serwera sieciowego.

Każda typowa lekcja ma `.py`, `.js` i `.md` pliki i opcjonalnie `.css`. Moduły JavaScript eksportują Page i Logic; strony Python ponownie wykorzystują Logic przeglądarki. Punkty końcowe, zdalne fragmenty i metody nazwane kierują się umowami Gramlot.

## Obecne ograniczenia nauczania

Przykłady są narzędziami do nauki, a nie kompletnych aplikacji biznesowych. Nie zapewniają polityki logowania, trwałości bazy danych ani struktury rekordów/formularzy. Sprawdź wymagania punktu końcowego lekcji i wybrane środowisko. Wbudowane przykłady JavaScript wymagają również kompatybilnej CSP; wdrożenie Logic-only z nazwą musi używać nazwanego Logic zamiast po prostu włączania wykonania wbudowanego.

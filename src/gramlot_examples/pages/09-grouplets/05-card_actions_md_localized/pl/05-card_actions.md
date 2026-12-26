# Akcje karty

Zarządzaj dostawą dla zamówienia SO-1042, dwanaście lamp warsztatowych dla Warsztatu Północnego. Przegląd zamówienia i faktury zapewnia kontekst; karta dostawy grupuje kontakt, okno czasowe i instrukcje rozładunku z zagnieżdżonym edytorem adresu. Briefing wysyłkowy śledzą te same dane w miarę ich edycji.

## Spróbuj kompletny przepływ pracy

1. Otwórz **Akcje** w obszarze Ustalenia dostawy. Wybierz **Dostawa rano** i zobacz
   zmianę okna, instrukcji i statusu. **Przygotuj notatkę kontaktu** używając
   bieżącego kontaktu/telefonu i wyświetla notatkę w briefingu; nic nie wysyła.
2. Edytuj miasto adresu. Zaznacz **Przejrzano** i złóż Adres dostawy.
3. Wybierz **Wyczyść** w obszarze Ustalenia dostawy, potem **Anuluj**. Każde pole pozostaje.
4. Wybierz Wyczyść ponownie i **Potwierdź**. Kontakt, telefon, okno, instrukcje
   i zagnieżdżony adres stają się puste, łącznie z polami wewnątrz złożonej karty.
5. Sprawdź, czy odwołanie do zamówienia, adres rozliczeniowy, odwołanie śledzenia, notatka akcji
   i stan złożenia/przejrzenia pozostają. Nawet edytowalne pole odwołania do zamówienia wewnątrz
   karty jest zachowywane: jej wiązanie wskazuje poza zakres danych karty.
6. Zaznacz **Zamówienie zafakturowane — zablokuj Wyczyść**. Wyczyść jest wyłączone w obu menu karty;
   pozostałe akcje menu pozostają użyteczne. Odznacz, aby włączyć je ponownie.
7. Ponownie wprowadź adres, a następnie użyj opcji Wyczyść zagnieżdżonej karty adresu: tylko
   miejsce docelowe zostaje wyczyszczone. **Przeładuj karty wysyłkowe** zachowuje bieżące dane.

## Źródło i własność

Python `@source shipping_card` deklaruje kartę, jej zwykłe `menu()`/`menuline`
wpisy i zagnieżdżoną kartę. `@source shipping_address` dostarcza wszystkie sześć pól adresu. Obie metody są zawarte w kodzie z pasującymi definicjami JavaScript. Istniejący mechanizm zdalny ładuje te fragmenty; złożenie nie wysyła RPC.

`delitem="^.canClear"` włącza wbudowaną opcję Wyczyść. Formuła danych wynika z pola wyboru faktury. Pominięcie/null ukrywa Wyczyść; fałsz go wyłącza. Niestandardowe wpisy nagłówka są tworzone jako jedno bezpośrednie menu podręczne. Menu głębiej w treści zachowują swoje zwykłe zachowanie.

Wyczyść używa współdzielonego okna dialogowego potwierdzenia i zapisuje wartość null tylko przez zapisywalne
`value` wskaźniki w rozwiązanym poddrzewie danych karty. Nie zastępuje torby ani nie odczytuje wartości z danych wejściowych przeglądarki. Wskaźniki zewnętrzne, `=` odczytaj powiązania, przekształcone wskaźniki i dane spoza pól są zachowywane. Blokada uzyskana podczas potwierdzenia, usunięcia karty lub zdalnej zamiany treści anuluje oczekujące wyczyszczenie. Są to lokalne akcje robocze bez zachowania lub usuwania formularza/bazy danych.

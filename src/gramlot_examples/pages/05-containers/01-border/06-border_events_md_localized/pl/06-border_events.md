# Zdarzenia granic i kontrolery

**Spróbuj tego:** Otwórz lub zamknij szufladę i zmień rozmiar regionu. Porównaj liczniki zdarzeń i ładunki, aby zobaczyć powiadomienia otrzymane przez kontrolery.

Załóżmy, że chcesz otrzymać krótką wiadomość o stanie ilekroć ktoś zamknie panel. Nie powinieneś musieć obserwować kodu HTML przeglądarki ani pisać drugiego obsługiwacza kliknięcia dla szuflady. Kontener może ogłosić zmianę, a Twoja strona może jej słuchać.

Te ogłoszenia są **zdarzeniami**. „dataController" **dataController** to mały fragment logiki strony, który uruchamia się, gdy nadejdzie zdarzenie, na które się subskrybuje. Tutaj kontrolery zamieniają zdarzenia szuflady i rozdzielacza na liczniki i czytelne wiadomości.

## Spróbuj tego

Zamknij Filtry i spójrz na **Zdarzenia widoczności**. Licznik się zwiększa i wiadomość wskazuje, że lewy region jest zamknięty. Otwórz go ponownie: otrzymasz kolejną zmianę.

Przesuń lewy lub dolny separator powoli, lub skup się na jednym i używaj klawiszy strzałek. Panel podąża za Twoją ręką natychmiast, ale **Ukończone zmiany rozmiaru** zmienia się, gdy skończysz przeciągać. Jest to przydatne, jeśli Twoja aplikacja chce reagować na rozmiar końcowy, a nie na każdy mały ruch.

Użyj **Ukryj Filtry z Danych**. Region znika, a raport widoczności również się aktualizuje. Zdarzenie opisuje zmianę w interfejsie, a nie tylko konkretne kliknięcie myszą. Odznacz, aby przywrócić widoczność; preferowana przez szufladę otwarta lub zamknięta pozycja to osobna ustawienie.

## Czytanie dodatkowych szczegółów

Tekst strukturalny poniżej każdej wiadomości jest zdarzenia **ładunkiem**: szczegóły przesłane z ogłoszeniem. W przypadku widoczności poszukaj regionu i tego, czy jest otwarty. Przy zmienianiu rozmiaru porównaj poprzedni rozmiar z nowym rozmiarem. Nie musisz zapamiętywać całego obiektu.

## Podłączenie własnego kontrolera

Okienko Filtry ma nodeId eventFilters. Parametr kontrolera subscribe_eventFilters_closable_change słucha jego ogłoszenia widoczności. Inne subskrypcje eventWorkspace, kontener, i splitter_resize, czyli zdarzenia zakończenia zmiany rozmiaru.

Przeczytaj nazwę w trzech częściach: subskrybuj, tożsamość komponenta i zdarzenie. Kontroler otrzymuje szczegóły i zapisuje swój wynik w Danych. Liczniki na ekranie następnie aktualizują się poprzez normalne powiązania.

Żadne zdarzenie nie jest liczane tylko dlatego, że strona się uruchamia. Spróbuj akcji i obserwuj wynik: to jest rozmowa między istniejącymi komponentami, a nie zastąpienie ich normalnego zachowania.

**Przykładowe dane:** `06-border_events_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan interfejsu użytkownika; wiązania obsługują późniejsze edycje.

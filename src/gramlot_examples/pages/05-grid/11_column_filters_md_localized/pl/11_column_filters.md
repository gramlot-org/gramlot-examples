# Filtry kolumn

Otwórz lejek obok **Miasto**. Początkowo Mediolan ma 2 klientów, Turyn 2, Rzym 1 i Puste 1. Wszystkie wartości są dozwolone, dopóki nie zmienisz wyboru.

## Spróbuj kompozycji

1. Naciśnij **Brak**, następnie sprawdź **Mediolan** i **Turyn**: wartości w kolumnie łączą się z OR.
2. Otwórz **Kategoria**, wybierz tylko **Sprzedawca**: różne kolumny łączą się z AND.
3. Otwórz ponownie Miasto: liczby wynoszą teraz Mediolan 1, Turyn 1, Rzym 0, Puste 1. Uwzględniają Kategorię, ale celowo ignorują własny wybór Miasta. Możesz dodać inne miasto bez czyszczenia bieżącego filtru.
4. Wybierz **John e Fred** aby przeciąć również dwa zestawy ID. Wyszukaj nazwę klienta, aby dodatkowo zawęzić ten sam widok.
5. Wybierz **Tutti**: tylko ograniczenie zestawu znika; wyszukiwanie i wybory kolumn pozostają.

**Resetuj** czyści tylko otwartą kolumnę. **Brak** jest aktywnym filtrem pasującym do żadnych wierszy, a nie żądaniem jego wyczyszczenia. **Wszystko** jawnie wybiera wymienione wartości. Wybrane wartości pozostają w menu nawet przy liczbie zero lub jeśli żaden pasujący rekord nie pozostaje w Bag. Lejek i krawędź nagłówka oznaczają aktywny filtr. Escape zamyka okno popup i przywraca fokus do jego przycisku.

## Przeczytaj kod

`columnFilters=True` włącza udostępniane menu nagłówka siatki; przykład nie buduje menu, nie liczy wierszy ani nie podłącza zdarzeń przeglądarki. `frameGrid` dostarcza normalną kontrolę wyszukiwania. `setFilter` używa zewnętrznych kolumn pola wyboru John/Fred wprowadzonych w zestawach klientów. Ich skrócone napisy zachowują pełne `title` etykiety.

Sąsiednia `_data.tytx` dostarcza sześciu wymyślonych klientów i początkowych łańcuchów członkostwa. Wszystkie sześć wierszy są już w rezydencyjnym Bag. Siatka z `windowInfo` odrzuca `columnFilters=True`: załadowane okno nie może dostarczyć kompletnych odrębnych wartości i liczb.

## Co oznacza liczba

Każda liczba stosuje filtr bazowy AND wyszukiwanie AND zestawy AND wszystkie pozostałe filtry kolumn. Wyklucza tylko filtr bieżącej kolumny. Edycja wiersza lub zestawu przelicza liczby i widoczne wiersze, łącznie ze zmianami na obecnie ukrytych rekordach. Filtry nigdy nie przepisują rekordów ani nie usuwają członkostwa.

Wybory porównują wpisane wartości, a nie sformatowane etykiety. Pustym tekstem i wartościami null jest opcja **Puste** opcja; zero i false są wartościami zwykłymi. Liczby, wartości logiczne i daty zachowują swoje typy. Komórki zagregowane, zestawy faseta zdalne i zbiorcze zmiany rekordów są poza tym przykładem.

### Wyszukaj wewnątrz okna popup

Popup używa frameGrid z tą samą searchBox i motywem CSS co siatka zewnętrzna. Jego współdzielona siatka Gramlot pokazuje: checkbox, wartość i liczbę wierszy. Współdzielona searchBox (Wartość i lupa) zawęża tylko tę wewnętrzną siatkę, z dosłownym tekstem bez rozróżniania wielkości liter. Ukryte zaznaczenia pozostają zaznaczone; wyczyszczenie tego wyszukiwania przywraca listę bez zmiany wyszukiwania siatki głównej ani jej kryteriów. Wszystko i Nic działają na wszystkie wartości kolumny, w tym wartości ukryte przez wyszukiwanie popup; Resetuj usuwa tylko to kryterium kolumny. Kliknij Wartość lub Wiersze, aby posortować wybory. Popup ponownie wykorzystuje swoją instancję siatki po ponownym otwarciu.

## Daty i okresy

Otwórz **Dołączony**. Wpisz **Marzec 2026** w **Od** (**marzo 2026** z włoską lokalizacją): współdzielony edytor dat wypełnia Od dniem 1 marca i Do dniem 31 marca. Pozostają trzej klienci. Możesz także użyć kalendarza, zlokalizowanej daty lub okresu względnego, takiego jak **ostatni miesiąc** (względem dziś). To wymaga tylko `dtype="D"` na kolumnie: kontrolki zakresu są dostarczane przez siatkę.

Oba punkty końcowe są włączające; pozostawienie jednego pustego oznacza otwarty koniec. Puste daty nie odpowiadają zakresowi. Zmiana prawidłowego zakresu zaznacza wszystkie daty w tym zakresie; poszczególne checkboxy następnie go zawężają. Ponowne zaznaczenie każdej daty powraca do czystego zakresu, więc nowe daty wewnątrz niego będą również pasować. Liczby wciąż wykluczają całe kryterium Dołączony i szanują wszystkie inne filtry.

Wyczyszczenie Od również czyści Do i zachowuje zaznaczone daty jako wybór jawny. **Resetuj** zamiast tego usuwa zarówno zakres, jak i zaznaczenie daty. Nieprawidłowy lub niekompletny tekst i odwrócone punkty końcowe pozostawiają ostatni zaakceptowany filtr w mocy i pokazują błąd. W przypadku kolumn datetime cały dzień punktu końcowego jest uwzględniany, używając tej samej konwencji strefy czasowej co ich wyświetlanie.

Popup ponownie wykorzystuje `dateTextBox(value="^.from", period_to=".to")`: `period_to` jest względnym celem Data dla końca zaakceptowanego okresu. Bez tego dateTextBox akceptuje pojedynczą datę. Sama strona nie ma analizowania dat ani obsługi filtrów.

Podpis wyszukiwania znajduje się poza kapsułką wprowadzania. Jego mały chevron otwiera menu Labelbox (`lbl_value`/`lbl_values`), również używane przez nagłówki grup; popup siatki używa tej samej searchBox i CSS.

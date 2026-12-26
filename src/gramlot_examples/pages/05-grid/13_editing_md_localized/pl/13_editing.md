<a id="ge-grid-10"></a>
# Edycja · projekty i walidacja

Kontrolka FrameGrid wyświetla 1000 wierszy rezydentnych, których wartościami są Bags. Współdzieli sesję formularza z wejściem nazwy partii. Kontrolki motywu galerii działają normalnie.

1. Kliknij dwukrotnie Ilość i wpisz `-` bez ukończenia liczby. Przewiń w inną stronę
   i z powrotem, a następnie otwórz ponownie komórkę: projekt przetrwa usunięcie edytora.
2. Wpisz `-3` i potwierdź klawiszem Enter. Nieprawidłowa wpisana wartość pozostaje w operacyjnych Danych
   i sesja blokuje akceptację. Przewijanie nie usuwa błędu. Użyj `3`
   aby go poprawić.
3. Wpisz `taken` w Reference i potwierdź. Endpoint walidacji tylko do odczytu czeka
   1,5 sekundy przed odrzuceniem odniesienia. Przewiń podczas oczekiwania: oczekujące
   staje się błędem nawet bez edytora. Ponowne otwarcie nie powtarza żądania.
   Wpisz `available` i czekaj na zakończenie sprawdzenia.
4. Akceptacja lokalna ustanawia nową lokalną migawkę. Przywracanie zwraca wszystkie pola
   i wiersze do tej migawki. Nie jest wykonywane zapisywanie w bazie danych.

Stan sesji jest wyświetlany ponad siatką. Niekompletne projekty, oczekujące sprawdzenia i błędy blokują lokalną akceptację. Opis i nazwa partii są wymagane. Notatki mają zmienną naturalną wysokość do limitu treści 96 px i używają zwykłego edytora wieloliniowego. Dane, wejścia Source, reguły walidacji i stan edycji używają wspólnego rdzenia; nie ma maszyn specyficznych dla aplikacji do przewijania, wejścia lub stanu walidacji.


Przyciski Błędy i Zmiany odczytują tę samą sesję. Lista zmian wyświetla zaległe oryginalne → bieżące wartości, w tym nazwę partii; nie jest to historia chronologiczna. Wybierz wpis, aby ujawnić jego komórkę lub skupić się na wejściu formularza. Wiersze odfiltrzowane nie są dyskretnie ujawniane przez zmianę filtru. Raporty aktualizują się po zakończeniu asynchronicznych sprawdzań, nawet gdy ich edytory są odmontowane.

W edytorze jednoliniowym strzałki w górę/w dół przenoszą się do tej samej kolumny w poprzednim/następnym widocznym wierszu, zachowując wersje robocze i błędy w sesji. Strzałki w lewo/w prawo przesuwają kursor w tekście; bez zaznaczenia, lewo na początku otwiera poprzednią edytowalną komórkę, a prawo na końcu otwiera następną, łącznie z wypełnionymi polami. Strzałki Shift/Ctrl/Alt/Meta zachowują zachowanie edytora. Tab/Shift+Tab zmienia edytowalne komórki. Notatki i kontrolki wyboru/daty/czasu zachowują własne zachowanie strzałek. Spróbuj zostawić nieprawidłową ilość za pomocą strzałki w dół, przewinąć i wrócić przez listę błędów.


Pierwszy wiersz zawiera dwunastoliniową notatkę dostawy. Jego kolumna deklaruje
`white_space='pre-wrap', max_height='96px', edit=dict(tag='textBoxArea')`. Przewiń wewnątrz notatki przed jej otwarciem, następnie kliknij dwukrotnie i przewiń wewnątrz textarea: oba użytkują ten sam maksymalnie 96px, zachowując pełny tekst. Zwiększ wysokość wiersza za pomocą uchwytu zmiany rozmiaru nagłówka wiersza: ograniczona notatka/edytor pozostaje na wysokości 96px. Pozostałe wiersze zachowują naturalną wysokość. Jest to podstawowe zachowanie kolumny, a nie CSS specyficzne dla strony ani okablowanie zdarzeń wejścia/przewijania.


Pełna weryfikacja: **Testuj nieotwartą komórkę** umieszcza ujemną ilość w wierszu 801 bez otwierania go. Kliknij **Zaakceptuj lokalnie**: walidacja obejmuje wszystkie 1000 wierszy, zgłasza tę komórkę i odrzuca akceptację. Wybierz błąd, aby otworzyć i poprawić komórkę, następnie potwierdź ponownie. Normalny filtr siatki nie zawęża zakresu walidacji.

Nazwany handler logiki oczekuje `formState.validate()` przed `accept()`. Sprawdzenia używają udostępnionej sesji i zadeklarowanych zasad wejścia; żaden edytor nie jest konstruowany dla nieotwartych komórek. Punkt końcowy demo opóźnia zastrzeżoną wartość `taken` o 1,5 sekundy; inne wartości zwracają się natychmiast, dzięki czemu kompletne skanowanie pozostaje praktyczne. Wszystkie odpowiednie wiersze są sprawdzane zdalnie; nie jest to pamięć podręczna wyników ani zapisanie bazy danych.

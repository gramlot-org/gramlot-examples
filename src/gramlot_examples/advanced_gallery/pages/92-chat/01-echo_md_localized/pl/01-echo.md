# Echo i interaktywne odpowiedzi

Napisz wiadomość i naciśnij **Wyślij**. Twoja wiadomość i pusta odpowiedź pojawią się jednocześnie. Serwer następnie wypisuje echo słowo po słowie, jak model pisze długą odpowiedź. Wiersz opinii nad polem wprowadzania pokazuje, co robi serwer. Te przerwy tylko ułatwiają obserwację demo; bazowe echo jest natychmiastowe.

Wybierz **Przykład Source** dwa razy. Każda odpowiedź to panel zamówienia z trzema kartami.

- **Klient**: nazwa (wymagana), email (sprawdzony), data dostawy, metoda wysyłki i notatki.
- **Pozycje**: edytowalną siatkę. `total` jest formułą kolumny `quantity * price`. Stopka pokazuje sumę. **Dodaj wiersz** i **Usuń** (najpierw zaznacz wiersz) zmieniają wiersze.
- **Podsumowanie**: nazwa klienta, liczba wierszy, suma, procent VAT i brutto. **Potwierdź** oznacza panel jako potwierdzony i wyłącza jego pola. Nic nie wysyła na serwer.

Edytuj jeden panel i spójrz na drugi: zachowuje własne wartości. Każdy panel ma własną ścieżkę Data względną (`.order` pod ścieżką wiadomości). Wysłanie innej wiadomości zachowuje oba panele, ich wartości i ich DOM. **Nowa konwersacja** czyści odpowiedzi i zachowuje niezapisany szkic. Zamknięcie strony kończy tę konwersację w pamięci.

Przycisk **+** akceptuje obrazy, PDF i tekst/kod UTF-8. Ten przykład pokazuje nazwy załączników i podglądy obrazów; nie interpretuje plików. Wybierz maksymalnie pięć plików. Przesyłanie rozpoczyna się po wybraniu i wznawia się na ostatnim potwierdzonem bloku 256 KiB, gdy strona jest otwarta.

Kompozytor wysyła żądanie przez Data binding. Asynchroniczny `process_message`
PageStore zapisuje części odpowiedzi w `reply_node` przez `run_sync`. Może również zwrócić zwykły tekst lub kompletny panel Gramlot Source jako ostateczną zawartość. Opinie i odpowiedzi przychodzą z powrotem przez to samo wiązanie. Panel Source używa zwykłych pól, formuł i siatki, dzięki czemu możesz go edytować na miejscu.

Otwórz **Kod** aby porównać, jak każdy serwer buduje konwersację. Ta lekcja działa lokalnie bez usługi AI ani poświadczeń dostawcy.

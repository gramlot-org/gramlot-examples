# Czat AI z obrazami

Napisz wiadomość i naciśnij **Wyślij**. PageStore wysyła rozmowę do modelu Anthropic wybranego w **Chat** i zapisuje odpowiedź do powiązanej rozmowy. Poproś go, aby narysował obraz. Serwer używa modelu OpenAI wybranego w **Image** do wygenerowania pliku PNG.
`/image <description>` żąda obrazu bezpośrednio.

Otwórz ikonę ustawień, aby zmienić tytuł, instrukcje lub notatki w tle. Zmieniają się przy następnym żądaniu. **Nowa rozmowa** czyści historię i ustawienia. Twoje wybory modeli pozostają.

Przycisk **+** dołącza obrazy, pliki PDF i pliki tekstowe/kodowe UTF-8. Możesz wybrać do pięciu plików. Przeglądarka przesyła je w blokach po 256 KiB, następnie wysyła ich odwołania należące do strony wraz z wiadomością. Dostawca może używać ich zawartości w kolejnych turach w ramach swojego budżetu kontekstu.

Okienko czatu udostępnia swoją rozmowę PageStore poprzez powiązanie danych. PageStore wywołuje dostawców i zwraca tekst lub Source zawierający wygenerowany obraz. Poświadczenia pozostają na serwerze.

Serwer sprawdza każdy wybór ponownie. Model, który nie jest oferowany, jest odrzucany przed jakimkolwiek wywołaniem dostawcy. Gdy serwer ustawia `GRAMLOT_AI_MODELS`oferowane są tylko te modele. W galerii publicznej każda sesja strony może wysłać ograniczoną liczbę wiadomości i wygenerować ograniczoną liczbę obrazów; powiadomienie powyżej pola wejścia mówi, gdy limit zostanie osiągnięty. Bez kluczy API lekcja wyświetla „Przykłady AI nie są skonfigurowane na tym serwerze“.

Brak przesyłania strumieniowego, anulowania lub trwałego archiwum. Zamknięcie strony kończy rozmowę.

# Edytor wizualny z asystentem

Edytor wizualny z rodziny Tools z czatem po prawej stronie. Opisz zmianę słowami, na przykład „dodaj formularz z polami nazwa i e-mail“. Asystent najpierw ocenia całe żądanie, czyta odpowiednie fragmenty podręczników Gramlot, następnie stosuje operacje Source jedna po jednej. Edytor sprawdza poprawność każdej operacji. Asystent widzi rzeczywisty wynik przed następnym krokiem. Odrzucona operacja pozostawia Source bez zmian.

Najpierw wybierz węzeł, aby uczynić go domyślnym celem. Ręczna edycja podczas żądania zatrzymuje kolejne operacje. Każde żądanie pozwala na maksymalnie dwanaście edycji i osiem ręcznych odczytów. Czat akceptuje wyłącznie tekst; nigdy nie uruchamia skryptów ani nie zapisuje plików.

Okienko czatu znajduje się obok edytora wizualnego. Jego PageStore wysyła bieżące Source, zaznaczenie i metadane widgetu do Anthropic. Edytor otrzymuje każdą żądaną zmianę przez powiązaną ścieżkę Data. Klucz API pozostaje na serwerze.

Gdy serwer ustawi `GRAMLOT_AI_MODELS`oferowane są tylko te modele, a każdy inny model jest odrzucany. Na publicznej galerii każda sesja strony ma limit żądań. Bez klucza API lekcja pokazuje „Przykłady AI nie są skonfigurowane na tym serwerze.“

# Stan formularza

Formlet układa pola. `form=True` nadaje ich zakresowi Source lokalny cykl życia formularza. Najbliższy formularz jest właścicielem punktu odniesienia i rejestrów; powiązania względne utrzymują blok wielokrotnego użytku.

1. Zmień **Mario** na **Luigi** i opuść pole: **zmieniono**, żółty.
2. Wpisz **Mario** ponownie: **ok**, zielony. Brak zmian netto do zapisania.
3. Wyczyść Nazwa lub wprowadź kwotę **-3**: **błąd**, czerwony. Obecne Data zawiera tę
   wpisaną wartość, nawet jeśli nie przejdzie walidacji.
4. Wpisz **-** jako Kwota lub **nie jest datą** jako Data. Source przechowuje niedokończony
   tekst; Data przechowuje ostatnią wpisaną liczbę/datę. Zapis pozostaje niedostępny.
5. Wpisz kod **zajęty** i opuść pole: Zapis pozostaje zablokowany podczas zdalnego
   sprawdzenia, a następnie pole pokazuje odrzucenie. Dostępny kod je wyczyści.
6. **Zapisz lokalnie** akceptuje bieżącą ważną migawkę. **Przywróć** przywraca ją
   bez odtwarzania kontrolek. Przeładowanie odrzuca tę lokalną migawkę.

`this.formState.registers` zawiera punkt odniesienia, zmiany, błędy, oczekujące i robocze Bag na formularzu Source. Zmiana zachowuje swoją wartość wyjściową, a nie tylko ostatni naciśnięcie klawisza. `formStatus` jest samoistnym tematem niosącym pochodne podsumowanie. Ten przykład projektuje to podsumowanie do `ui`, poza `record`, więc zmiany interfejsu nie są edycjami formularza.

To jest przykład cyklu życia GUI, a nie trwałość bazy danych. Cofnij/Powtórz, zagnieżdżone magazyny formularzy i potwierdzenie zapisu serwera należą do późniejszych przyrostów.

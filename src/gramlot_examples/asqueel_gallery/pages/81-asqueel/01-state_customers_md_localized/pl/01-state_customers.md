# Stan i klient

Zmień Stan po wyborze Klienta. Warunek twardy zachowuje starą selekcję z błędem; warunek miękki jest preferencją. Parametry to reaktywne wiązania Data. Przełącz etykietę Stan między Pełnym imieniem i nazwiskiem a Kodem: caption_field odświeża etykietę, zachowując wybrany klucz.

**Tekst wolny lub klient** jest `dbComboBox`: jego wartością jest sam tekst. Enter zachowuje tekst wolny; strzałki lub klik wybierają sugestię z tej samej tabeli klientów, a `selected_suburb` kopiuje lokalność tego klienta do Data.

Host udostępnia usługę selektora Asqueel tylko do odczytu dla bazy danych Invoice PostgreSQL. Dwie `dbSelect` kontrolki i `dbComboBox` wywołują ten sam `dbSelect` punkt końcowy. Ich wybrane wartości i podpisy należą do `selection` gałęzi Data tej strony.

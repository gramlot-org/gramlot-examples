# Załaduj i zapisz klienta

Klucz żądania jest powiązany z `request.pkey` na PageStore. Jego kontroler odczytuje
`app.customer` przez `self.db()` i umieszcza rekord w `customer.record`. Węzeł klienta zawiera `pkey` i `status` atrybuty. Zapisanie publikuje
`save_customer`; jego kontroler waliduje projekt, aktualizuje Asqueel i zatwierdza.

Strona otwiera się z już załadowanym klientem. Gdy PageStore się uruchamia, jego
`_onStart` kontroler odczytuje pierwszych 20 klientów po kluczu, oferuje je po nazwie w
**Klient do załadowania**, i umieszcza klucz pierwszej nazwy w `request.pkey`. Wybierz inną nazwę, aby ją załadować, lub wpisz klucz w **ID klienta do załadowania**.

W galerii publicznej host mapuje `app.customer` na `invc.invc_customer` w
**test_invoice_pg_xl**; `name` mapuje na `account_name`. Klucze to 22-znakowe ciągi takie jak `UOoM_JZuPLyFcrTUxRxEIQ`. Są to wymyślone rekordy demonstracyjne udostępniane bazom danych siatek. Zapisanie zmian nazwy i e-maila tego klienta.

Nieudane wyszukiwanie zachowuje poprzedni rekord i załadowany ID. Zapisanie używa tego załadowanego ID, a nie bezskutecznego żądanego klucza. Pusta nazwa lub e-mail są odrzucane. Popraw i zapisz ponownie: projekt pozostaje dostępny po błędzie.

Opcjonalny samodzielny runner SQLite inicjalizuje klucze **1** i **2**. To jest lokalna arykada, a nie baza danych używana przez galerię publiczną.

Publikacja potwierdza akceptację; `saved` w Bag potwierdza zatwierdzenie. Przeładowanie ponownie odczytuje bazę danych. To jest dedykowana baza danych demonstracyjna, a nie framework autoryzacji aplikacji lub wspólnego rozwiązywania konfliktów.

Załaduj tego samego klienta w innej ramce lub połączonym oknie. Zapisz tutaj, a następnie przeładuj tam: obie używają tej samej bazy danych, podczas gdy każdy PageStore zachowuje własny projekt. Ostatni udany zapis wygrywa.

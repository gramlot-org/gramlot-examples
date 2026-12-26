# Pola wyboru drzewa

## Spróbuj

1. Zaznacz **Dokumenty** przed otwarciem. Załadowane dzieci dziedziczą zaznaczenie;
   **Katalog (leniwą)** zapisuje to bez żądania jeszcze jego dzieci.
2. Rozwiń **Dokumenty**, a następnie **Katalog (leniwą)**. Punkt końcowy jest teraz wywoływany:
   **przewodnik** i **odniesienie** przychodzą już zaznaczone.
3. Odznacz **przewodnik**. Element nadrzędny pokazuje częściowe zaznaczenie. Obserwuj **Zaznaczone ścieżki**
   zmieniają się bez pisania programu obsługi zdarzenia.
4. Kliknij **Wyczyść zaznaczenia** aby wpisać pusty ciąg do powiązania. **Wymagane (zablokowane włączone)** pozostaje zaznaczone;
   **Niedostępne (zablokowane wyłączone)** pozostaje niezaznaczone. Żadne pole wyboru nie można edytować.

## Deklaracja

`storepath` wskazuje na Worek danych zawierający węzły. `checkedPaths` jest powiązaniem dwukierunkowym: drzewo zapisuje ścieżki rozdzielone przecinkami względem tego worka, a aplikacja może zmienić tę samą wartość danych, aby zaktualizować zaznaczenia.

Lista `checkedPaths` jest jedynym źródłem zaznaczenia: każdy rysunek je oblicza na podstawie tekstu pod adresem, więc edycja tekstu zmienia zaznaczenia, a wyczyszczenie go czyści każde zaznaczenie, które można edytować. `checkChildren=True` zaznacza potomków zaznaczonej ścieżki. Domyślnie jest już prawdziwe; jest tutaj jawne, aby lekcja była czytelna. W przypadku wartości false każdy węzeł jest niezależny. Zaznaczenie elementu nadrzędnego nie pobiera chętnie jego nierozwiązanych dzieci. Rozszerzenie Katalog ocenia jego `dataRemote`
resolver; przybyłe dzieci podążają za listą. Zbuforowany worek jest ponownie wykorzystywany przy ponownym otwarciu. Bezpośrednie zaznaczenie nierozwiązanego odgałęzienia może również uruchomić jego resolver.

Przykładowy worek w `05-checkboxes_data.tytx` dostarcza podpisy. Tylko atrybut węzła `checked='disabled:on'` lub `'disabled:off'` ustala zaznaczenie, które kliknięcia i lista nie zmieniają; te zablokowane węzły nie są uwzględniane w `checkedPaths`. Z `checkChildren` lista zawiera zaznaczone węzły bez załadowanych dzieci, więc nierozwiązane odgałęzienie reprezentuje się samo, dopóki jego załadowani potomkowie go nie zastąpią. Gałąź z zaznaczonymi i niezaznaczonymi załadowanymi dziećmi ma mieszane zaznaczenie.

Punkt końcowy Python dostarcza tylko leniwą torbę. Komponent zarządza propagacją, zaznaczeniami częściowymi i powiązaniami; przykład nie wymaga niestandardowego zachowania JavaScript.

Pusta początkowa lub zaktualizowana `checkedPaths` czyści zaznaczenia, które można edytować, zachowując
`disabled:on` i `disabled:off`. Nazwanie wyłączonej ścieżki w powiązaniu również pozostawia jej zablokowany stan niezmieniony.

# Karty zamówienia

Przygotuj zamówienie na dwanaście lamp warsztatowych: potwierdź dane kontaktowe klienta, sprawdź adres faktury i uzgodnij dostawę do warsztatu. Każda karta wyznacza wyraźną granicę grupy powiązanych pól. Jej nagłówek pozostaje dostępny, gdy pola są zwinięte. Poniższe briefing zawsze następuje te same dane w Data.

## Spróbuj pełny przepływ pracy

1. Zmień nazwę klienta; tytuł karty i briefing aktualizują się razem.
2. Popraw miasto warsztatu i instrukcje rozładunku. Adres rozliczeniowy pozostaje
   niezmieniony, ponieważ każda karta ma własną ścieżkę danych.
3. Zaznacz **Przejrzano** w każdym nagłówku klienta, faktury i dostawy po sprawdzeniu
   tej sekcji. Podpis jest zadeklarowany z `checkboxLabel="Reviewed"`.
   Licznik pokazuje trzy przejrzane sekcje. Zewnętrzne pole wyboru Dostawę przejrzano
   edytuje ten sam stan co nagłówek dostawy.
4. Zwiń adres warsztatu, a następnie jego rodzica dostawę. Otwórz ponownie rodzica: adres
   pozostaje zwinięty. Enter lub spacja aktywuje strzałkę, a kliknięcie
   tytułu rozwija kartę. Działa też zewnętrzne pole zwijania dostawy.
5. Przeładuj karty zamówienia. Source jest pobierany ponownie, ale szkice, znaki przeglądu i stany zwinięcia
   znajdują się w Data i są przywracane. Zawijanie samodzielnie nie wysyła żadnego żądania.

## Source i własność

`order_cards` zwraca kartę klienta z polami autorskim i dwiema zdalnymi kartami adresu/dostawy. `order_delivery_fields` komponuje zagnieżdżoną kartę warsztatu. `order_address_fields` jest ponownie używany dla fakturowania i wysyłki. Wszystkie definicje
`@source` Pythona znajdują się w Code, z równoważną stroną JavaScript.

Nagłówek klienta jest na górze; nagłówek faktury jest po lewej, a nagłówek dostawy po prawej. Zwinięte boczne nagłówki rozkładają się w wiersz. `title` używa zwykłego wiązania; nie jest wymagany szablon tytułu specyficzny dla karty. `collapsed` i `checkbox`
używają zapisywalnych wskaźników ^, względnie do ścieżki danych każdej karty. Parametry tylko do odczytu/literalne nie uzyskują oddzielnego stanu lokalnego. Przykładowe dane są inicjowane przez standardowy `_data.tytx` plik towarzyszący.

## Zakres i odniesienia do poprzedniej wersji

Na podstawie `projects/gnrcore/packages/test/webpages/gnrwdg/test_grouplet_card.py`zwłaszcza test_0_plain, test_3_sides, test_4_bound_state oraz test_5_nested, a także
`gnrjs/tests/grouplet_card.test.js` i `gnrpy/tests/web/grouplet_card_test.py`. W przeciwieństwie do starszych ścieżek stanu względem obiektu wywołującego, wszystkie parametry karty następują zwykłą rozdzielczość ścieżki danych Gramlot. Użyj logicznego collapsible/collapsed, a nie "closed".

Znaki przeglądu to lokalna lista kontrolna, a nie weryfikacja ani zatwierdzenie w bazie danych. Ten przyrost nie obejmuje jeszcze menu/Clear, dokumentacji inline, useForm, autosave ani ładowania profilu zasobów. Są to oddzielne planowane przyrosty.

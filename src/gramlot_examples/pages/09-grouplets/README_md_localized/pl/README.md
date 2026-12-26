# Grouplets w rzeczywistych przepływach pracy edycji

- [Onboarding klienta: dostosowanie szczegółów klienta](01-remote_fragment.md): Zmiana typu klienta, edycja danych kontaktowych i powrót do poprzedniego typu: jego szkic pozostaje dostępny.
- [Adresy zamówienia: ponowne użycie jednego edytora dwa razy](02-independent_instances.md): Edycja adresu dostawy zamówienia, podczas gdy jego adres rozliczeniowy pozostaje bez zmian.
- [Wizyta serwisowa: sporządzenie dokumentacji witryny](03-nested_fragments.md): Edycja kontaktu witryny, adresu i notatek dostępu, a następnie ponowne załadowanie sporządzonej sekcji bez utraty szkicu.

Na podstawie starszych testów adresu/kontaktu i zagnieżdżonych groupletów. Każda strona zawiera kompletne metody Python @source, bliźniaczą wersję JS i przykładowe dane. Użyj zgodnej kompilacji core groupletów. Edycja szkicu nie oznacza zapisywania do bazy danych.

## Przegląd zamówienia z kartami (g04)

Kompletny dossier klienta/faktury/dostawy pokazuje nagłówki groupletCard, niezależne pola wyboru przeglądu, zagnieżdżone zwijanie, wszystkie strony nagłówka, współdzielone źródło adresu @source i odświeżanie zdalne, które zachowuje szkic. Zobacz 04-order_cards.md.


## Pulpit wysyłki z akcjami kart (g05)

Pełny pulpit wysyłki dodaje niestandardowe akcje menu nagłówka i potwierdzony Clear. Spróbuj czyszczenia nadrzędnego/zagnieżdżonego, Anuluj i blokadę faktury; sprawdź zachowane zamówienie, fakturę, śledzenie i stany foldowania/przeglądu. Python @source shipping_card i
shipping_address są zawarte w kodzie z wyjaśnieniem krok po kroku.


## Przekazanie klienta z przewodnikami wbudowanymi (g06)

Kompletne formularze klienta, dostawy i zagnieżdżonego adresu zawierają znaczące przewodniki Markdown. Instrukcje dostawy wskazują bieżący kontakt/miejsce docelowe przez dane. Spróbuj otwierania klawiatury, przewodników na złożonych kartach, ukrywania i ponownego załadowania przy zachowaniu szkicu. Trzy wymagane metody Python @source są zawarte w kodzie.

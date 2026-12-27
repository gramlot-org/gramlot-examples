# Zdalne sterowanie sygnałem

Zmiana **Częstotliwość** tutaj i obserwuj częstotliwość oraz wykres w laboratorium poniżej. Wybierz **Mnożenie** i porównaj zgłoszony pik z sygnałem mieszanym. Konsola rozpoczyna się przy 5 Hz, zerowej fazie dla B i odejmowania, więc pierwsze połączenie jest widoczne.

## Jak to działa

Konsola i wbudowane laboratorium to dwie strony Gramlot. Każda ma własne Data. Iframe kopiuje cztery jawne ścieżki z konsoli podczas połączenia i za każdym razem, gdy się zmieniają.

- `lab.a.params.frequency` ustawia pierwszą częstotliwość.
- `lab.b.params.phase` ustawia drugą fazę.
- `lab.mix.operation` wybiera obliczenie.
- `lab.running` uruchamia lub wstrzymuje animację.

Te wejścia podróżują w jednym kierunku. Lokalna edycja wewnątrz laboratorium pozostaje lokalna do czasu, aż konsola wyśle kolejną zmianę na tę ścieżkę. Kanał zwrotny to oddzielne `dataSubscriber` które kopią `lab.result.peak` z iframe do `lab.readback` na tej stronie. Konsola otrzymuje pik bez odbierania żadnych tablic próbek.

# Brakujące dane

Zatrzymaj przerwę w linii lub połącz obserwacje po obu stronach brakującego pomiaru.

## Spróbuj

Podążaj linią od sekundy 3 do sekundy 6. Włącz **Połącz brakujące pomiary**. Segment teraz łączy dwa obserwowane punkty. Poszukaj znaczników w sekundach 4 i 5. Oba wciąż brakują.

## Jak to działa

Wiersze zachowują swoje znaczniki czasu i zawierają jawne pomiary o wartości null. Pole wyboru edytuje `.styles.signal.spanGaps` poprzez opcje serii Bag. Połączenie zmienia tylko rysunek. Nie dodaje żadnych pomiarów do wierszy.

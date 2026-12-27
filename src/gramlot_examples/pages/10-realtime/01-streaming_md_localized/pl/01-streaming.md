# Przesyłanie fal sinusoidalnych

> **Co się dowiesz** — Wstrzymaj lub zmień szybkość kroczącego sygnału 600 próbek.

To oryginalny przykład kroczące fali sinusoidalnej 600 próbek. Wybierz 2, 10, 30 lub 60 aktualizacji na sekundę. Wstrzymaj, aby zbadać lub powiększyć; wznów, aby śledzić nowe dane. Reset odbudowuje początkowy wybór próbek.

Zwykły klient `dataController` timer wywołuje towarzyszący `Logic.tick`. Usuwa najstarszy wiersz i dołącza jedną nową próbkę do tego samego Bag. Dwie krzywe przesunięte fazowo dzielą te same pozycje X. Zmiana żądanego tempa zachowuje ostatnie 600 próbek. Licznik obserwowanego tempa mierzy aktualizacje timera, a nie wyrenderowane klatki.

Moduł strony `01-streaming.js` zawiera również generowanie sygnału `Logic`; renderowanie wykresu to istniejący wspólny komponent. Porównaj kompatybilne silniki w ustawieniach wykresu. Nie wprowadzono próbnika serwera, WebSocket ani specjalnego buforu przesyłania.

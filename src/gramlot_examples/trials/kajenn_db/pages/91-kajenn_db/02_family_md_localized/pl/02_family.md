# Edycja klienta w wielu oknach

Bezpośrednie i zagnieżdżone strony iframe oraz połączone okna używają własnych PageStores, z jednym fizycznym WebSocketem w głównej galerii. Każda strona może czytać i zapisywać.

Wybierz tego samego klienta w **Klient do załadowania** w ramce bezpośredniej i w połączonym oknie. Zmień jego nazwę i zapisz w oknie, a następnie załaduj ponownie w ramce, aby zobaczyć zatwierdzoną wartość. Powtórz z ramki zagnieżdżonej. Strona nie zastępuje roboczej wersji innej strony podczas zapisywania: zmiany bazy danych stają się tam widoczne po ponownym załadowaniu. Ostatnie pomyślne zapisanie wygrywa; ten przykład nie zapewnia automatycznej synchronizacji ani rozwiązywania konfliktów między wersjami roboczymi. Zamknięcie elementu nadrzędnego zamyka połączone okna potomne.

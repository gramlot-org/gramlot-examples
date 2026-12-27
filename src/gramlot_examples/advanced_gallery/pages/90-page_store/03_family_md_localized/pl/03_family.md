# Publikuj z rodziny stron

Ta sama lekcja dotycząca klienta działa w bezpośredniej ramce iframe, wewnątrz pośredniej ramki iframe i w niezależnie otwartych połączonych oknach. Galeria to strona główna: posiada jedyne fizyczne WebSocket. Otwarte okna zachowują odniesienie do otwieracza poprzez rel="opener"; należą do tej samej rodziny Gramlot.

1. Załaduj klienta 1 w bezpośredniej ramce iframe.
2. Załaduj klienta 2 w zagnieżdżonej ramce iframe. Bezpośrednia ramka iframe nadal wyświetla klienta 1.
3. Otwórz połączone okno klienta i załaduj tam klienta 2.
4. Użyj Otwórz połączoną kopię wewnątrz zagnieżdżonej ramki iframe, a następnie w nowym oknie,
   aby utworzyć kolejne pokolenie. Załaduj klienta 1, a następnie spróbuj 99.
5. Zamknij okno pośrednie: jego własne okna podrzędne się zamknięcia; ramki równorzędne
   pozostają użyteczne. Zamknięcie głównej galerii zamyka wszystkich połączonych potomków.

Każda strona klienta ma odrębny pageId i własny Bag PageStore. Jego przycisk używa gramlot.publish({topic: 'load_customer', server: true}, {pkey}') bez zmian. Wspólny protokół rodziny kieruje publikacją przez rodziców do głównej, a następnie do serwera. Pominięcie pageId kieruje do magazynu nadawcy, a nie magazynu głównego. Akceptacja i zmiany binderu wracają do prawidłowego dziecka.

PageStore klienta i jego kontroler, do którego zasubskrybowano, znajdują się w poprzedniej lekcji, 02_customer_lookup.py. Pośredni kontener to 04_nested_branch.py; nie dodaje kodu transportu lub komunikatów aplikacji. Cały interfejs użytkownika to zwykłe źródło Gramlot. Nie jest używany żaden pracownik, ręcznie konstruowany WebSocket ani równoległy protokół postMessage.

Aby zbadać transport, otwórz panel sieci przeglądarki dla głównego: istnieje jeden WebSocket do gramlot/store. Strony podrzędne nie otwierają własnych gniazd.

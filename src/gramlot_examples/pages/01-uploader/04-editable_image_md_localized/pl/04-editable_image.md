# Edytowalne obrazy

Wybierz obraz PNG, JPEG lub WebP, dostosuj jego kadrowanie i potwierdź. Pierwsza kontrola przechowuje adres URL danych PNG w torbie danych strony. Druga wysyła PNG przez operację przesyłania aplikacji. Ta demonstracja zwraca tymczasowy adres URL danych i nie utrwala obrazu; aplikacja może zamiast tego przechowywać bajty jako plik serwera lub w swojej bazie danych i zwrócić adres URL do wyświetlenia.

Strona jawnie dołącza dostawcę aparatu fotograficznego przeglądarki. Jeśli dostęp do aparatu jest dostępny, **Zrób zdjęcie** otwiera podgląd na żywo; aparat zatrzymuje się po przechwyceniu lub anulowaniu i obraz otwiera się w tym samym edytorze. Wymagane są uprawnienia przeglądarki i bezpieczny kontekst.

Gdy przechwytywanie ekranu jest dostępne, **Przechwytuj ekran** otwiera selektor przeglądarki. Wybierz ekran, okno lub kartę; udostępnianie zatrzymuje się po jednej klatce i ten sam edytor pozwala ci oprawić wynik. Mogą być wymagane uprawnienia przeglądarki i systemu operacyjnego.

Przesyłanie wymaga serwera, który je akceptuje. Serwer Kajenn i serwer Python Uvicorn `gramlot-gallery` akceptują przesyłanie. Bezserwerowy export je również akceptuje. Publiczne galerie hostowane, pozostałe serwery Python i serwer Node.js/Bun nie akceptują: tam **Prześlij** oznacza każdy plik komunikatem „Przesyłanie jest niedostępne w tym środowisku“. Linia pod **Przesyłanie aplikacji** wskazuje, który przypadek ma zastosowanie; kontrolka **Tylko przeglądarka** działa w obu przypadkach.

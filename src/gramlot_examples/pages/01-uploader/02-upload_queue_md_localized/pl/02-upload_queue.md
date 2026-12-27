# Kolejka przesyłania i metadane

Wybierz dwa pliki i zaznacz każdą nazwę pliku w kolejce. Wpisz tytuł i opis dla każdego, a następnie wybierz ponownie pierwszy plik, aby zobaczyć jego wartości. **Wyślij** wysyła każdy plik z polami należącymi do jego wiersza. Formularz staje się tylko do odczytu po rozpoczęciu transferu.

Przykład wykorzystuje wspólny program przesyłania, czyli `selectedPath` wiązanie danych i zwykłe kontrolki Gramlot z reaktywną ścieżką danych. Aplikacja deklaruje pola i sprawdza je w operacji przesyłania. Liczy bajty i zwraca pola, ale **nie** przechowuje zawartości plików. Każdy plik jest ograniczony do 1 MiB.

Przesyłanie wymaga serwera, który je akceptuje. Serwer Kajenn i serwer Python Uvicorn `gramlot-gallery` akceptują przesyłanie. Eksport bez serwera też je akceptuje. Hostowane galerie publiczne, inne serwery Python i serwer Node.js/Bun nie: tam **Wyślij** oznacza każdy plik komunikatem „Przesyłanie jest niedostępne w tym środowisku“. Linia na górze strony wskazuje, który przypadek ma zastosowanie; wybieranie plików i edytowanie kolejki działają w obu.

# Załączniki

Wybierz jeden lub więcej małych plików przed zapisaniem rekordu. Pozostają one w kolejce przeglądarki. Kliknij **Zapisz rekord**: pliki z kolejki przładowują się automatycznie. Wybierz wgrane załącznik z listy, aby wyświetlić podgląd tekstu lub obsługiwanego obrazu rastrowego, lub usuń go za pomocą **Usuń załącznik**. Więcej plików wybranych po zapisaniu przesyła się automatycznie.

To jest demonstracja w pamięci aplikacji, a nie trwały magazyn: rekord i pliki są dostępne tylko w bieżącej sesji strony; przeładowanie uniemożliwia dostęp, a dane pozostają w pamięci do czasu zakończenia procesu lub Worker. Każdy plik jest ograniczony do 1 MiB. Aplikacja wiąże rekord ze swoją sesją strony, wykorzystuje wielokrotnie wykorzystywalny menedżer załączników i zapewnia własne operacje przesyłania, wyświetlania listy, podglądu i usuwania. Jest publiczna i nie ma logowania; rzeczywiste aplikacje muszą zapewnić własną uwierzytelnioną tożsamość, uprawnienia dostępu do rekordu i trwały magazyn.

Przesyłanie odczytuje zapisany identyfikator rekordu z udostępnionego kontekstu aplikacji Bag po rozpoczęciu każdego przesyłania. Metadane dotyczące pliku pozostają oddzielone.

Przesyłanie wymaga serwera, który je akceptuje. Serwer Kajenn i serwer Python Uvicorn z `gramlot-gallery` akceptują przesyłanie. Bezserwerowy eksport również je akceptuje. Publiczne galerie hostowane, pozostałe serwery Python i serwer Node.js/Bun nie: **Przesyłanie** oznacza każdy plik „Przesyłanie jest niedostępne w tym środowisku“. Linia u góry strony wskazuje, który przypadek ma zastosowanie; wybieranie plików i edycja kolejki działają w obu.

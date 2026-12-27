# Opublikuj żądanie klienta

Przeglądarka publikuje load_customer z argumentem pkey o nazwie. Pominięcie pageId wybiera jego własny PageStore. subscribe_load_customer=True aktywuje nazwany kontroler serwera.

1. Klucz ładowania 1: pojawia się Mario Rossi i status zmienia się na załadowany.
2. Klucz ładowania 2: Anna Bianchi zastępuje rekord i załadowany identyfikator zmienia się na 2.
3. Klucz ładowania 99: status zmienia się na błąd, klient nie znaleziony. Anna i jej załadowany identyfikator pozostają widoczne.
4. Klucz ładowania 1 ponownie: błąd się czyści i rekord się zmienia.

customer.record zawiera rekord. customer?pkey i customer?status to atrybuty węzła; customer.error zawiera błąd biznesowy. dataBinder mapuje tę gałąź na view.customer. Klient reaguje poprzez zwykłe powiązania.

Potwierdzenie publikacji ok potwierdzają walidację i akceptację przed wykonaniem się subskrybentów; nie jest to wynik wyszukiwania. Oczekiwane błędy są jawnie przechwytywane przez kontroler i zapisywane do Data; nieoczekiwane wyjątki są rejestrowane przez serwer. Nie ma niejawnej ścieżki błędu ani odpowiedzi na ukończenie.

Stałe rekordy utrzymują przykład w stanie działającym bez bazy danych. Zamień read_customer na dostęp do bazy danych aplikacji. Kontrolery działają obecnie synchronicznie; ładowanie może być zbyt krótkie, aby zobaczyć.


Po sukcesie PageStore publikuje customer_loaded do zwalidowanego nadawcy page_id. Przeglądarka subscribe_customer_loaded dataController zapisuje powiadomienie gałąź wyświetlana jako **Zdarzenie serwera**. W użytku między stronami pojawia się to u nadawcy, natomiast binder aktualizuje odbiorcę. Akceptacja i to zdarzenie są niezależne.

Kontroler przeglądarki również odczytuje _subscription_metadata.pageId i wyświetla
**Zdarzenie serwera — identyfikator PageStore**. Serwer zapewnia tożsamość magazynu źródła niezależnie od ładunku aplikacji; nie jest to identyfikator odbiorcy przeglądarki.

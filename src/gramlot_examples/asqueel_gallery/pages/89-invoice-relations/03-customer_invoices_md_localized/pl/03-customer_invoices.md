# Przeglądaj faktury klientów

Drzewo wyświetla do 25 klientów z fakturami, posortowanych według nazwy. Każdy klient pojawia się raz, nawet jeśli ma kilka faktur. Otwórz klienta, a następnie jedną z jego faktur. Rozwiń wiersz, aby zobaczyć jego produkt. Porównaj dwie faktury, aby zobaczyć, które wiersze należą do każdej z nich. Drzewo odczytuje rekordy z PostgreSQL w miarę otwierania jego gałęzi.

Otwórz **Kod → Logika** aby śledzić dwa rodzaje relacji. Klient może mieć wiele faktur, a faktura może mieć wiele wierszy. W obu przypadkach `relManyResolver` używa identyfikatora nadrzędnego. Wiersz odnosi się do jednego produktu. Tutaj `relOneResolver` odczytuje `product_id` gdy otworzysz wiersz. Na przykład „Wiersz 2 · Ilość 79“ oznacza 79 jednostek produktu pokazanego poniżej.

To drzewo tylko do odczytu wyświetla jedną relację na wiersz. Serwer sprawdza pełną ścieżkę przed zwróceniem produktu. Produkty są liśćmi.

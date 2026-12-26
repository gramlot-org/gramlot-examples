# Klienci w różnych adapterach baz danych

Wyszukaj klienta, zaznacz go i sprawdź miejscowość oraz pełną nazwę stanu. Otwórz ponownie i wyczyść zaznaczenie. W dbComboBox Enter zachowuje swobodny tekst; strzałki lub kliknięcie wybierają sugestię.

Host Asqueel przekazuje `auxColumns='@state.name'` bezpośrednio, bez aliasu modelu w kolumnie. Asqueel zwraca `_state_name`; `selected__state_name` i zapisuje to do Data strony. Kolumny pomocnicze wyświetlają klienta i stan z etykietami modelu. Ta sama strona Python otrzymuje `state_name` projekcję z ich runnerów; ci dostawcy zachowują natywne outer join i adnotację F.

Źródło ma 3200 klientów. Kopia zachowuje każdy wiersz i jego 21 fizycznych kolumn. Nie dodano żadnej polityki usunięcia logicznego ani fizycznej kolumny nazwy stanu. Dostawca tylko do odczytu zwraca co najwyżej dziesięć sugestii.

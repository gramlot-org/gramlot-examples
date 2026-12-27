# Ponowne użycie formularza adresu

Ada chce, aby przesyłki były wysyłane do **Rzymu** a faktury wysyłane do **Mediolanu**. Uzupełnij te miasta. Zmień miasto wysyłki na **Turyn**. Spójrz na dwa podglądy: jeden się zmienia, a drugi wciąż mówi Mediolan.

Otwórz **Kod**. Ten sam pomocnik adresu tworzy oba edytory. Każdy wywołujący daje swojemu formletowi inną **datapath**, gałąź, od której zaczynają się względne wiązania. Pole miasta zatem czyta i zapisuje albo miasto wysyłki, albo miasto rozliczeniowe. Kropka w jego ścieżce sprawia, że ta lokalizacja jest względna wobec własnego formletu.

**Sprawdź swoją wiedzę.** Gdzie byś dodał kod pocztowy dla obu adresów? Dodaj pole raz w pomocy. Oba formularze je otrzymają i każda instancja zachowuje własną wartość.

<a id="ge-grid-09"></a>
# Pływająca siatka · zmiana rozmiaru i przewijanie

Pływające okienko otwiera się z 1000 rekordami już umieszczonymi w rezydentnej Bag. Jego środek wykorzystuje układ flex z padding 5px na wszystkich czterech stronach. FrameGrid wypełnia pozostałą przestrzeń bez stałej wysokości. Jego górny region zawiera pasek narzędzi wyszukiwania; jego środek zawiera Grid. Pływające okienko nie ma oddzielnego paska narzędzi zawartości. Okno i siatka używają współdzielonych komponentów bez obsługi zmiany rozmiaru lub przewijania specyficznej dla przykładu.

1. Przeciągnij dolny prawy róg okna, aby zrobić je krótsze i wyższe. Pasek wyszukiwania
   i nagłówki kolumn pozostają nad treścią przewijaną.
2. Poszerz okno i sprawdź wieloliniowe notatki dostawy. Zawęź je ponownie:
   zadeklarowane szerokości kolumn pozostają, z przewijaniem poziomym w razie potrzeby.
3. Przeciągnij dolną krawędź numeru wiersza, aby powiększyć ten wiersz. Zmień rozmiar okna,
   przewiń w dół i wróć: ten wiersz zachowuje swoją ręczną wysokość.
4. Zaznacz treść przewijaną i naciśnij End, aby dotrzeć do **R1000**, następnie Home, aby wrócić.
   Tylko widoczne wiersze i margines są zainstalowane.
5. Szukaj **R0999**, wyczyść filtr, a następnie posortuj kolumnę. Zamknij i ponownie otwórz
   pływające okienko: siatka zachowuje swój widok i wysokości wierszy.

Uchwyt zmiany rozmiaru akceptuje również klawisze strzałek (10 pikseli lub 1 ze Shift). Niewidoczne naturalne wysokości wierszy są szacowane do momentu zmierzenia; zakres paska przewijania może się regulować w miarę wchodzenia wierszy do okna widoku. Dane pozostają w pełni rezydentne.

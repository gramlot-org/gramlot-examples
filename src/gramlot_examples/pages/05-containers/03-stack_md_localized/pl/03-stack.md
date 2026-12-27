# Przełączanie stron w jednym stosie

**Spróbuj:** Użyj suwaka powyżej stosu, aby odwiedzić demo, edytować je i powrócić później. Istnieje jeden centralny stos; odwiedzana strona zachowuje swój stan.

A **stackContainer** zawiera kilka paneli, ale pokazuje tylko jeden na raz. W przeciwieństwie do tabContainer, nie dodaje kart. Tutaj suwak znajduje się powyżej jednego centralnego stosu: każde demo ma jeden iframe i jeden zestaw Data, bez oddzielnej miniatury.

## Spróbuj

Przesuń suwak i zatrzymaj się na demo. Po 350 milisekundach widok centralny i jego tytuł przełączają się na to demo. Podczas przesuwania poprzednie demo pozostaje widoczne.

Szybko przesuwaj się przez kilka pozycji. Ładuje się tylko wybór, na którym się zatrzymasz; pominięte demo nie uruchamiają się w tle.

Wybierz demo z polem tekstowym. Wpisz coś, odwiedź inne demo, a następnie wróć. Twoja edycja jest nadal tam: stos ukrył stronę bez jej przeładowania. Suwak pozostaje powyżej pełnoszeroką demo również na wąskich ekranach.

## Jeden stos, jedna instancja na demo

Górny region borderContainer zawiera tytuł i suwak. Jego centrum zawiera jedynym stackContainer. Każdy panel deklaruje swój iframe z adresem URL dostarczonym przez hosta. Gramlot czeka, aż panel pojawi się po raz pierwszy, zanim przypisze adres URL do przeglądarki. Karuzela się wyklucza, aby uniknąć zagnieżdżenia rekursywnego.

Każdy iframe deklaruje `src_wrapper="data"` aby załadować początkowe Data przykładu bez kart galerii. Domyślnie `lazy=True` utrzymuje nieodwiedzone panele bezczynne.

Odwiedzone panele pozostają zamontowane, aby ich Data i edycje przetrwały zmiany wyboru. Tylko jeden panel jest widoczny; odwiedzenie innego demo nie tworzy drugiej kopii istniejącego.

## Jak działa pauza

Suwak zapisuje `.panel`, domyślnie zero. dataController obserwuje ten indeks z `_delay=350`, wyszukuje klucz i tytuł, a następnie aktualizuje `.active` i `.activeCaption`Stos wiąże `selectedPage` do `.active`.

To jest **debouncing**: czekaj, aż użytkownik się zatrzyma, a następnie działaj na jego ostatecznym wyborze. Utrzymuje bieżącą stronę widoczną podczas przesuwania suwaka i unika ładowania demo, przez które użytkownik tylko przechodzi.

## Wybór początkowy

Dwie klasy setterów danych wybierają pierwsze demo i jego tytuł. Suwak zaczyna od zera. Każda lekcja ma własne Data, a iframe zarządza jej pierwszym ładowaniem.

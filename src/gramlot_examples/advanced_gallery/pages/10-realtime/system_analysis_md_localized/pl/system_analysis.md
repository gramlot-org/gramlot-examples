# Monitor systemu

> **Co się nauczysz**
>
> Mały serwer emituje puls w Data w regularnych intervalach. Normalny dataController odwiedza
> jeden handler na stałej liście kołowej. Handler zwraca Bag; controller
> zapisuje wynik do Data, a wiązania WebSocket aktualizują widoki.

## Spróbuj

W środowisku Node lub Bun ten przykład wymaga opcjonalnego pakietu `systeminformation`. Zainstaluj go na serwerze poleceniem `npm install systeminformation@latest` lub `bun add systeminformation@latest` i uruchom galerię ponownie. Pakiet ładuje się dopiero przy pierwszym pomiarze. Jeśli go brakuje, strona wyświetla instrukcję instalacji.

Rdzenie CPU, pamięć, procesy i aktywność sieci otwierają się automatycznie. Możesz przesuwać, zmieniać rozmiar lub maksymalizować ich okna. **Dodaj panel** otwiera pozostałe widoki. **Wstrzymaj** wyłącza odczyty; **Odtwórz** włącza je ponownie. Zamknij okno, aby zatrzymać jego odczyty, chyba że inne otwarte okno potrzebuje tego samego handlera.

Każde okno używa `constrainTo` z referencją Source obszaru roboczego poniżej kontrolek. Procenty odnoszą się do obszaru roboczego, więc cztery początkowe panele dzielą dostępną przestrzeń, a maksymalizacja jednego pozostawia kontrolki próbkowania dostępne.

**Tick co** to interwał między pozycjami na liście, a nie pełny skan. Lista jest budowana raz i nigdy nie jest skracana, gdy panele się zamykają. Każdy tick przesuwa jeden pozycję, włączając pominięte pozycje; po ostatniej wraca do pierwszej. Nieaktywny panel nie powoduje uruchomienia następnego handlera w tym samym ticku.

## Przeczytaj trzy klasy

`Page`, `PageStore` i `PsutilHandler` pojawiają się kolejno w tym module. Nie ma osobnego kolektora ukrytego w okienku Code.

- `Page` komponuje wspólne pływające okienka, wykresy, siatki i pasek narzędzi. Jego
  `readings` mapowanie określa, które rodziny pomiarów każdy panel potrzebuje.
- `PageStore.main()` konstruuje unikalną listę handlerów i deklaruje controller
  obserwując `clock.tick`. `clock.index` zapisuje następną pozycję w Data.
- `PsutilHandler` zapewnia `psutil_*` metody. Każda metoda zbiera jeden rodzaj
  i zwraca nowy Bag. Nie zapisuje do Data na stronie.

## Śledź jeden tick

```text
example's asyncio interval → clock.tick → dataController
  → next position in the circular list
  → running and a related panel open?
  → handler returns Bag → controller updates metrics
  → WebSocket deltas → chartView / frameGrid
```

Interwałem zajmuje się `on_startup`:, hak z `PageStore` dla pracy, która trwa tak długo, jak strona. Serwer rozpoczyna zadanie na jego pętli zdarzeń po
`main(root)`. Serwer anuluje zadanie, gdy strona się zamyka.
`asyncio.sleep()` daje pętli zdarzeń czas między tickami. Zwykły controller działa synchronicznie, gdy `clock.tick` zmienia się. Nie ma `_timing` wsparcia dla timera ani usługi timera w core czy integracji serwera, oraz nie ma przeglądarki polling czy potwierdzenia próbki.

Zadanie zapisuje Data za pomocą `await self.run_sync(...)`. Serwer uruchamia tę funkcję na tej samej ścieżce i pod tą samą blokadą co zmiany controllerów i binderów. W ten sposób timer i binder nigdy nie modyfikują Data strony w tym samym czasie.

Zadanie wymaga pętli zdarzeń, która przetrwa żądanie. Uvicorn i Kajenn mają taką pętlę. Flask i Django odmawiają otwarcia tej lekcji z błędem „PageStore.on_startup wymaga pętli zdarzeń, która przetrwa żądanie“.

`control` przechowuje stan uruchomienia, interwału, historii, limitu procesów i panelu.
`metrics` przechowuje wynikowe wiersze i status. `clock` przechowuje puls i kursor. Nieudany czytnik zapisuje `error` i ustawia uruchomienie na fałsz. Odtwarzanie wznawia pierścień. Czytnik z pominięta szybkością odrzuca swoją linię bazową, aby ponowne otwarcie nie wykorzystywało nieaktualnego interwału.

## Bags i bindingi

Przeglądarka używa `datapath='monitor'` i bindingi względne. Puste Bags wykresu/siatki istnieją przed pierwszą asynchroniczną migawką serwera, ponieważ siatki potrzebują swoich danych przy dołączeniu. Następne zmiany Data docierają poprzez `dataBinder`.

Kontroler stosuje tylko zwróconą rodzinę. Punkty historii są dołączane i przycinane zamiast zastępowania wszystkich metryk. Pojemność dysku odczytuje jeden punkt montowania na cykl użycia, zatrzymując pozostałe punkty; cykl listy partycji usuwa znikłe punkty montowania. Czytniki wspólne występują raz w pierścieniu, nawet jeśli dwa panele ich używają.

## Zrozumieć pomiary

Rodzina może obejmować kilka wywołań systemu operacyjnego: `process_iter` skanuje wszystkie procesy i jest droższe niż odczyt pamięci. Pętla ucieka między cyklami, ale nie może przerwać synchronicznego odczytu psutil. Szybkości CPU i I/O używają upływu czasu monotonicznego dla każdej rodziny; pierwsze odczyty i resetowe liczniki są nieznane, nie zerami fałszywymi. Bazowe wartości CPU procesu używają PID plus czasu utworzenia. CPU procesu 100% oznacza jeden rdzeń.

Historie przechowują 1, 5 lub 15 minut, ograniczone do 1801 punktów na serię. RAM i swap są odczytywane osobno, więc ich wykres łączy najnowsze dostępne wartości. RAM to
`total - available`; RSS procesu może liczyć strony wspólne wielokrotnie. Sumy sieciowe obejmują pętlę zwrotną. Pojemności punktów montowania nie są sumowane. Połączenia globalne nie są odczytywane.

## Uruchom lokalnie

Zainstaluj `gramlot-examples[system-monitor]` i użyj lokalnego uruchamiającego monitor Pythona z włączonym WebSocketem. Strona działa na serwerach Uvicorn i Kajenn. Mierzy maszynę serwera, a nie przeglądarkę. Czas zbierania nie obejmuje transportu i renderowania. Zamknij stronę, aby anulować jej interwał.

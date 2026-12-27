# Wykresy · Raporty na żywo

> **Co się dowiesz** — Użyj istniejących raportów serwera ze współdzielonym konfiguratorem wykresów. Zarówno konfiguracja jak i wyświetlane wiersze znajdują się w Data: zmiany docierają do wykresów poprzez zwykłe wiązania.

## Zacznij tutaj

- **Sprzedaż australijska:** roczne sumy bazy danych, jedna siatka i dwa wykresy obserwujące jej przefiltrowany widok. Porównaj przychód, liczę odrębnych klientów, przychód na klienta i zmianę roczną.
- **Sprzedaż w czasie:** przygotowane na serwerze codzienne lub miesięczne migawki ze stabilnymi osiami odtwarzania. Nawigacja czasowa wybiera migawki; nie agreguje rekordów biznesowych w rendererze.
- **Stany i przedmieścia:** kliknij stan, sprawdź granice przedmieść ABS, a następnie wróć do Australii. Rok, miara i wyszukiwanie w siatce pozostają wybrane.
- **Wiersze atrybutów / Wiersze wartości:** taka sama umowa raportu z obiema reprezentacjami wiersza Bag, obejmując puste wyniki i nieudane żądania.

## Silniki i reaktywność

ECharts zapewnia widoki 2D, 3D i geograficzne; Plotly zapewnia widoki 2D, numeryczne 3D i geograficzne; Vega wspiera zaimplementowane słupki, linie i wykresy kołowe; uPlot obsługuje sygnały linii numerycznej/czasowej. Silniki ładują się po użyciu. Konfigurator oferuje obsługiwane kombinacje. 3D wymaga WebGL.

Wykres odczytuje wiersze Bag i jego konfigurację Bag. Zmiana jednego z nich aktualizuje widok. Filtrowanie siatki zmienia widok współdzielony bez usuwania wierszy źródła. Niezależne wykresy utrzymują niezależną konfigurację nad tym samym magazynem.

## Wymagania serwera

Strony sprzedaży używają istniejącego dostawcy PostgreSQL/Asqueel tylko do odczytu, geometrii stanu australijskiego i plików lokalności ABS SAL 2021. To są oryginalne raporty bazy danych, nie zastępcze fixture'y. Dwie wyraźnie nazwane fixture'y wierszy są przykładami determinacyjnego kwalifikowania. Nie jest dołączona żadna aplikacja faktur.

Wspólne **Wykresy** sekcja wprowadza komponenty z mniejszymi lekcjami. Te raporty na żywo rozszerzają tę sekcję o oryginalne przypadki end-to-end. Odłącz Example, Explanation i Code, aby zbadać je obok siebie.

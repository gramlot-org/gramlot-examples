# Przesuń węzły i gałęzie za pomocą canvasSvg

Trzy grupy są rodzeństwem w jednym SVG. Każda ma stabilne `moveId`. Dwie `moveParent` wartości definiują gałąź od A przez B do C. Spróbuj przesunąć A z Shift, aby przesunąć cały diagram.

Linia i krzywa używają `moveFrom` i `moveTo` aby śledzić ich punkty końcowe. Gdy B się porusza, koniec linii i początek krzywej go śledzą. Pierwszy punkt kontrolny krzywej również porusza się z B.

- Przeciągnij B i wybierz **Cofnij** aby cofnąć ruch. Wybierz **Ponów** aby zastosować to ponownie. Każde polecenie pojawia się tylko gdy jest dostępne.
- Włącz **Pokaż siatkę** i przesuń B między liniami. Sama siatka pozostawia ruch wolny.
- Włącz **Przyciągnij do siatki**, ukryj siatkę i przeciągnij ponownie. B nadal przyciąga się do wybranego kroku siatki. Zmień krok z 10 na 20 jednostek SVG i przeciągnij ponownie. Podczas przesuwania gałęzi C utrzymuje swoją odległość od B.
- Użyj **Powiększ** aż rysunek przekroczy okno widoku. Przeciągnij tło, aby przesunąć widok, a następnie użyj **Pomniejsz** lub skurcz, aby zmienić skalę.
- Wybierz **Przywróć układ** aby zwrócić węzły do ich pozycji początkowych. Zoom, pozycja przewijania i ustawienia siatki pozostają takie jak były.

Kanwa udostępnia pasek narzędzi. SVG przechowuje przesunięcia lokalnie. Powiąż `moveOffsets` ze ścieżką Data, gdy inna część strony wymaga tych przesunięć.

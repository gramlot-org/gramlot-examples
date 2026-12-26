# Adnotacje obrazów

> **Co się dowiesz**
>
> Dodaj adnotacje do obrazu za pomocą jednego `drawingPane`. Komponent dostarcza swój pasek narzędzi
> i zapisuje edytowalne kształty bezpośrednio do Data Bag.

## Spróbuj

Wybierz **Strzałka**, **Rysuj** lub **Koło** i przeciągnij na plan. Wybierz **Tekst**,
kliknij na obraz, wpisz notatkę i naciśnij Enter. Escape anuluje edycję tekstu. Użyj **Wybierz** aby przenieść adnotację; kliknij dwukrotnie notatkę tekstową, aby ją edytować.
**Kolor** i **Rozmiar pióra** zmieniają wybraną adnotację i kolejne pociągnięcia.
**Usuń** usuwa wybraną adnotację.

Otwórz Inspector i sprawdzaj `drawing.annotations` w Data podczas rysowania lub przesuwania adnotacji. Obraz pozostaje niezmieniony: adnotacje są osobną warstwą. Możesz oddzielić Example, Explanation i Code, aby porównać je obok siebie; zamknięcie oddzielonego panelu umieszcza go z powrotem na karcie.

## Najważniejszy kod

`datapath="drawing"` przyznaje przykładowi jego własny obszar Data. Ścieżka względna
`.annotations` należy do tego obszaru. Towarzyszący `06-drawing_data.tytx`
inicjuje go jako pusty **Bag**, załadowany przez galerię przed uruchomieniem strony.
`drawingPane` edytuje oryginalny Bag; strona nie wymaga kodu inicjacyjnego.

`image=IMAGE` dostarcza małą samodzielną planimetę SVG, dlatego ten przykład nie wymaga serwera obrazów. Zastąp tę stałą własnym adresem URL obrazu.
`annotations="^.annotations"` wiąże komponent z oryginalnym Bag. Komponent dostarcza swoje narzędzia; strona nie implementuje zdarzeń rysowania ani nie duplikuje paska narzędzi. `height="480px"` rezerwuje użyteczny obszar edycji.

## Co zawiera Bag

Każda adnotacja jest podrzędnym Bag z typem, współrzędnymi, kolorem i szerokością obrysu. Strzałki przechowują dwa punkty końcowe; koła przechowują środek i promień; udaremnienia ręczne przechowują listę punktów; adnotacje tekstowe przechowują tekst i pozycję. Współrzędne odnoszą się do oryginalnych wymiarów obrazu, dlatego zmiana rozmiaru widoku nie zmienia zapisanej geometrii. Edycja lub usunięcie kształtu aktualizuje ten Bag.

Ten przykład zachowuje adnotacje **tylko w Data bieżącej strony**. Nie przesyła obrazu, nie spłaszcza adnotacji w nim ani nie zapisuje na serwerze. Przeładowanie strony rozpoczyna się od pustego Bag. Trwałość serwera to oddzielny krok.

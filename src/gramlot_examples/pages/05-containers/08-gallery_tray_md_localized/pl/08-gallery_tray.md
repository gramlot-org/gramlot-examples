# Tacka galerii

Zacznij od pustego obszaru roboczego. Pasek narzędzi czyta katalog galerii; wybierz przykład i naciśnij **Dodaj** aby otworzyć go na karcie przy **powiększeniu 65%**. Dodaj ten sam przykład dwukrotnie, aby porównać niezależne kopie.

## Spróbuj

1. Dodaj przykład pola tekstowego i przykład suwaka. Nic się nie ładuje, zanim naciśniesz Dodaj.
2. Edytuj pole. Przeciągnij kartę za jej tytuł, zmień rozmiar za pomocą uchwytu w prawym dolnym rogu, a następnie wróć do pola: jego wartość zostaje zachowana.
3. Użyj kontrolki powiększenia karty, aby ją powiększyć. Iframe zmienia rozmiar wraz z kartą; zwykłe przewijanie strony pozostaje dostępne, gdy jej zawartość wymaga więcej miejsca.
4. Dodaj więcej przykładów. Karty zaczynają się w dwóch kolumnach, a obszar roboczy rozszerza się pionowo. Przewiń obszar roboczy, aby dotrzeć do późniejszych wierszy.
5. Zmień warstwę karty, aby zachodziła na inną. Na tej samej warstwie karty zatrzymują się w kontakcie. Każda karta korzysta ze standardowych kontrolek wyboru, rotacji i zmiany rozmiaru z tacki.

Tacka i karuzela są wykluczone z selektora, aby uniknąć rekurencyjnego osadzania samego selektora. Lista obejmuje typowe lekcje galerii, a nie narzędzia specyficzne dla hosta ani natywne wtyczki mobilne.

## Trzy małe odpowiedzialności

`main` tworzy `framePane`: zwykły pasek narzędzi menu powyżej pustego `trayPane`. `example_picker` buduje zgrupowane wybory z udostępnionego katalogu, bez duplikowania jego listy.

Towarzyszący `_data.tytx` inicjuje pusty Bag układu i zerową liczbę kart. Żadna lekcja nie jest ładowana początkowo.

Udostępniony JavaScript `addExample` kontroler zapisuje wiersz geometrii do `galleryTray.layout`, gdzie kluczem jest następująca właściwość nowej karty: `node_label`. `scale=0.65` jest przechowywany obok pozycji, rozmiaru, warstwy i rotacji. Następnie tworzy kartę i jej iframe za pomocą przeglądarki Builder. Nie jest potrzebna konstrukcja DOM ani osobny rejestr stanu.

Każda karta zawiera jeden iframe. Udostępniony kontroler przeglądarki ustawia `src_wrapper: 'data'` na iframe, dzięki czemu dziecko ładuje własne początkowe Data bez powtarzania zakładek galerii. Ta strona posiada własne Gramlot Source, Data i Logic; rodzic posiada tylko układ kart. Przesunięcie lub zmiana rozmiaru zmienia istniejącą prezentację karty, zachowując ten sam iframe i jego aktywną stronę. Przeładowanie tacki odrzuca te strony; ten przykład nie utrwala ich zawartości.

Tytuły katalogów i adresy URL dostarczone przez hosta są wartościami dynamicznymi, dlatego używają małego `dataSetter`. Zwykłe dane przykładowe pozostają w `_data.tytx`. Zobacz też `gallery_urls`/`galleryUrls` mapowanie umożliwia również dostarczanie przez eksporter dokumentacji samodzielnych adresów URL stron.

Użyj trzech kontrolek po lewej stronie tytułu karty do rotacji, powiększenia i warstwy. Krzyżyk po prawej stronie usuwa tę kartę i jej wpis układu; inne karty zachowują swoją aktywną zawartość. Licznik poniżej układu Bag. Nowo dodane karty mają nowe klucze, więc dodawanie po usunięciu nie zastępuje przetrwałej karty.

## Etykiety pól

`lbl` deklaruje widoczną etykietę i kojarzy ją z wejściem poprzez udostępnioną labelbox. Nie jest potrzebna oddzielna etykieta HTML ani powtórzona nazwa ARIA.

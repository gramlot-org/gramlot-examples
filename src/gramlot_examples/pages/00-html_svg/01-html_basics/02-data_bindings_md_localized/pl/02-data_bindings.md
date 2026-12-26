# Dane i powiązania

## Spróbuj

Wpisz tekst w pole wejściowe: akapit zmienia się natychmiast. Przesuń kursor nad akapit, aby zobaczyć ten sam tekst jako podpowiedź. Przesuń suwak: akapit zanika bez zmiany tekstu. Wiadomość używa tekstu o rozmiarze 48 px, więc zmiana przezroczystości jest łatwa do zauważenia.

## Dlaczego te linie

`default` inicjuje powiązany wpis na stronie **Magazyn danych**, Bag, gdy jeszcze nie ma wartości; istniejąca wartość jest zachowywana:
`message` zawiera tekst i `opacity` zawiera liczbę. Data to bieżący stan strony; jest oddzielona od deklaracji opisujących jej interfejs.

`^message` łączy deklarację do `message` wpisu. Na wejściu HTML
`value` odczytuje ten wpis i edycje użytkownika zapisują się z powrotem do niego. `live=True` w Pythonie (`live: true` w JavaScripcie) zapisuje podczas wpisywania lub przeciągania, zamiast czekać na zdarzenie zmiany kontroli.

Drugie wejście jest również zwykłym HTML: `type="range"` czyni go suwakiem.
`min`, `max` i `step` to stałe atrybuty określające jego zakres. Jego `value`
jest połączony z `opacity`, więc przesunięcie suwaka aktualizuje ten wpis Data.
`lbl` dostarcza każdą widoczną etykietę i automatycznie ją kojarzy z jej wejściem. Nie ma potrzeby powtarzania etykiety w atrybucie ARIA.

`root.p("^message", ...)` łączy **zawartość** do Data. Jego `title="^message"` łączy **atrybut HTML** do tego samego wpisu. Jego `opacity="^opacity"` łączy **atrybut stylu** do wpisu suwaka. Jeden mechanizm powiązania działa dla wartości, zawartości i atrybutów; nie jest potrzebna procedura obsługi zdarzenia ani ręczne redrawowanie. Suwak zatrzymuje się na 0,2, aby tekst pozostał widoczny.

## Spójrz wewnątrz za pomocą Inspektora

Gdy ten przykład jest otwarty, wybierz **Inspektor** na pasku galerii. W **Data**, znajdź `message` i `opacity`, a następnie wpisz i przeciągnij ponownie: ich wartości zmieniają się wraz z kontrolkami. W **Source**, znajdź dwa `input` węzły i `p`
węzeł. Zbadaj wartość i atrybuty akapitu: zawierają `^`
połączenia zadeklarowane w kodzie.

Source opisuje, co strona zawiera i jak jest połączona. Data zawiera to, co te połączenia aktualnie czytają. To rozróżnienie dotyczy również komponentów Gramlot wprowadzonych po Fundamentals.

# Karty

**Spróbuj:** wpisz nazwę klienta z jedną literą, przełącz się na Notatki i wróć. Nieprawidłowy szkic pozostaje w tym samym polu; zaakceptowana wartość Data nie zmienia się.

## Przełącz, a następnie zamknij

Każde dziecko deklaruje `pageName` i `title`:

```python
tabs = pane.tabContainer(selectedPage="^.page", height="240px")
customer = tabs.contentPane(pageName="customer", title="Customer")
customer.textbox(value="^.name", lbl="Name")
```

Przełączanie kart ukrywa panel bez odrzucania jego kontrolek ani niedokończonych edycji. Zamknięcie `closable=True` panelu usuwa jego Source i kontrolki. Te operacje są różne: żadna z nich nie usuwa automatycznie rekordu Data.

Napisz coś w **Notatki**, przełącz się i wróć. Następnie zamknij Notatki. Linia
**Zapisane notatki** zachowuje tekst. Przeładuj, aby odtworzyć zamknięty panel.

## Opcje

Zwinięta sekcja **Opcje** kontroluje główny obszar roboczy:

- **Wybrana strona** zmienia powiązaną `selectedPage`; kliknięcia na karty również ją aktualizują.
  `selected` raportuje indeks oparty na zero.
- **Prezentacja** wybiera karty kształtne lub podkreślenie. **Pozycja karty** wybiera
  górę, dół, lewo lub prawo. **Wyrównanie** ustawia etykiety wzdłuż tej strony.
- **Nieprzeczytane wiadomości**, **Kolor odznaki** i **Ikona Notek** aktualizują kartę, nawet gdy
  jej panel jest ukryty.
- **Zapobiegaj zamknięciu Notek** sprawia, że `onClose` odmawiają zamknięcia. Wyłącz to, aby zamknąć.

**Zagnieżdżona krawędź** pokazuje, że karta może zawierać inny układ: zmień rozmiar jej regionu Narzędzi, zwiń jej szufladę lub edytuj tę samą zaakceptowaną nazwę klienta.

## Zdarzenia i odniesienie wizualne

**Sprawdź zdarzenia kontenera** raportuje ukrycie, pokazanie, wybór, zamknięcie i zamknięcie. Kontrolery zapisują te komunikaty w Data; zwykłe przełączanie kart nie wymaga kontrolera aplikacji.

**Porównaj style kart, pozycje i wyrównanie** zawiera zaawansowane odniesienie: 8 kart dla dwóch stylów na czterech stronach, następnie 6 dla wyrównania poziomego/pionowego. Wszystkie pozostają pracującymi edytorami. Ich wybór jest niezależny, podczas gdy ich pola udostępniają względne ścieżki Data. Paski lewo/prawo utrzymują swój tekst poziomie. Jeśli pasek jest zbyt krótki, jego etykiety się przewijają.

## Przeczytaj kod

`main` komponuje opcje, obszar roboczy, raport zdarzeń i odniesienie. Trzy panele obszaru roboczego mają oddzielne metody. `variant_card` jest ponownie używany przez dwie pętle: nie ma 14 skopiowanych definicji paneli. Możesz zacząć od `workspace` i jego trzech metod panelu; inne metody demonstrują opcjonalne zachowanie.

`02-tabs_data.tytx` dostarcza przykładowe wartości. Atrybuty Interface `default` inicjalizują opcje; powiązania obsługują później zmiany. Wszystkie 14 kart odniesienia i główny obszar roboczy zachowują swoje oryginalne cechy.

# Załaduj wybory za pomocą callback przeglądarki

**Spróbuj:** Wyszukaj Sample 02 i wybierz wynik. Callback przeglądarki odczytuje lokalną Bag; wybrany kod pojawia się w obu polach bez połączenia z serwerem.

Wyszukaj 100 losowych próbek wygenerowanych raz na tej stronie. Callback odczytuje Data Bag bez żądania do serwera.

**Używa:** kolekcji wejścia 0.3, współdzielonego labelbox, Source i Data bindings oraz nazwanej Logic przeglądarki. Bez endpointów lub silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

Wyszukaj `Sample 02` aby zobaczyć próbki 020–029, a następnie wybierz jedną. Drugie pole odzyskuje swoją etykietę z wybranego kodu. Ponowne wyszukiwanie nie regeneruje wartości losowych: sprawdź `samples` w Data inspector, aby zobaczyć te same 100 rekordów.

Python deklaruje kontrolkę i nazywa jej metodę Logic przeglądarki:

```python
fields.callbackSelect(value="^choice", callback="searchChoices", lbl="Sample")
```

Metoda Logic otrzymuje `(node, kw)`. `_querystring` pyta o dopasowania; `_id` pyta o rekord kodu już w Data. Zwraca `{rows, identifier: 'id', caption: 'name'}`. Wiersze to obiekty z kodami i etykietami string. Przykład odczytuje je z Data Bag zainicjalizowanej przez zwykły kontroler startowy. Nie jest potrzebny endpoint, ręczny kod DOM ani drugie stanu aplikacji.

Callback może również zwrócić Promise. Kontrolka wyświetla stan oczekujący i odrzuca odpowiedzi z wyszukiwań zastąpionych lub usuniętych kontrolek. Błędy callback pojawiają się poniżej wejścia. Obowiązują te same zasady kodu/etykiety, klawiatury i invalid-draft co w Filtering select.

Włącz tryb tylko do odczytu bez zastępowania wejścia; warianty układu etykiet znajdują się w Settings (⚙) w stopce galerii. Oba pola używają tego samego `lbl_` i `box_` kontraktu co wcześniejsze kontrolki, z kompaktowymi kartami i ograniczoną szerokością pól.

</details>

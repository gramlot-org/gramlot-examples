# Zestawy klientów

Naciśnij **Dodaj Johna**, **Dodaj Marka** i **Dodaj Freda**. Każdy przycisk dodaje kolumnę checkbox do tej samej siatki. Zaznacz jednego klienta zarówno dla Johna, jak i dla Freda: zestawy są niezależne. Ponowne naciśnięcie przycisku Dodaj zachowuje istniejące członkostwa.

## Dane

Plik towarzyszący `_data.tytx` zawiera trzy rekordy klientów, początkową kolumnę Customer i trzy puste ciągi pod `sample.sets`. Przykład nie używa bazy danych ani punktu końcowego. Każdy zestaw przechowuje identyfikatory klientów jako tekst oddzielony przecinkami; pusty ciąg oznacza brak członków. Wartości poniżej siatki pokazują te ciągi poprzez zwykłe wiązania danych.

## Dodawanie kolumny

Zarówno strony Python, jak i JavaScript wykorzystują wspólną `addSet` metodę Logic w pliku JavaScript. Zmienia ona **strukturę Bag**, którą siatka już obserwuje. Nie przebudowuje siatki ani nie modyfikuje rekordów klientów.

Kolumny checkbox pojawiają się na pierwszym miejscu z kompaktowymi podpisami J, M i F. Ich `title` zachowuje pełną nazwę dla etykietek narzędzi i dostępnych etykiet.

Atrybuty kolumny to:

- `check='multiple'`: niezależne checkboxy członkostwa.
- `checked='^.sets.john'`: ciąg Data odczytywany i aktualizowany przez tę kolumnę, względem ścieżki danych siatki.
- `checkedField='id'`: pole wiersza identyfikujące klienta; nie jest to wyświetlana nazwa.

Deklaratywna struktura siatki może używać tych samych atrybutów:

```python
struct.column('john', name='John', check='multiple',
              checked='^.sets.john', checkedField='id')
```

Dodanie lub usunięcie identyfikatora zastępuje ciąg Data, więc wiązania i inne siatki obserwujące ten sam zestaw również się aktualizują. Członkostwo wykorzystuje literał `(',' + value + ',').includes(',' + id + ',')`: `C1` nie pasuje do `C10`, a interpunkcja nie jest wyrażeniem regularnym. Identyfikatory muszą być niepustymi ciągami bez przecinków.

## Zakres

Ta lekcja zmienia członkostwo jednego widocznego klienta na raz; nie wymaga załadowania wszystkich rekordów. Identyfikatory nieobecne w aktualnie załadowanych wierszach pozostają w zestawie. Usunięcie kolumny ze struktury nie wymazuje jej ciągu Data. Te kolumny zewnętrzne nie są polami wiersza i są wykluczone z zwykłego sortowania pól i wyszukiwania. Przypisanie zbiorcze, sumy i różnice są poza zakresem tej lekcji.

## Łączenie zestawów z wyszukiwaniem

Najpierw dodaj kolumny i przypisz Acme do Johna i Freda, Birch tylko do Johna i Cedar tylko do Freda.

- **John** pokazuje Acme i Birch, łącznie z klientami wspólnymi z innymi sprzedawcami.
- **John i Fred** pokazuje tylko Acme: przecięcie, nie suma.
- **Wszyscy** usuwa tylko filtr zestawu; członkostwa i wszelkie wyszukiwanie pozostają niezmienione.

Wpisz `Birch` w polu wyszukiwania siatki. John nadal pokazuje Birch, podczas gdy John e Fred nie pokazuje żadnych wierszy. Wybierz Tutti: Birch pozostaje widoczny, ponieważ wyszukiwanie wciąż obowiązuje. Wyczyść wyszukiwanie, aby ponownie zobaczyć wszystkich klientów.

Zwykły związany `setFilter` parametr zawiera pola kolumn pól wyboru: `john`, `john,fred`lub pusty ciąg. `filterSets` metoda zapewnia istnienie tych kolumn przed ich zmianą. Siatka rozwiązuje ich `checked` ścieżki i łączy ich członkowstwa w ID za pomocą AND. Jej podstawa `filter`wyszukiwanie i ustaw wkład pozostają oddzielne; wyczyszczenie lub zastąpienie jednego nie usuwa innych.

Jeśli odznaczyć John podczas wyświetlania John, ten wiersz natychmiast znika z widoku, ale pozostaje w Bag klientów. Zmiany zewnętrzne na ciągi zestawu aktualizują również widok. Żadne wiersze nie są kopiowane, usuwane ani przepisywane przez filtrowanie.

Filtrowanie zestawu obecnie wymaga pełnego rezydentnego Bag. Siatka z `windowInfo` odrzuca niepusty `setFilter` zamiast udawać, że załadowane wiersze są pełnym wynikiem. Zdalne filtrowanie zestawu wymaga przyszłej umowy dostawcy.

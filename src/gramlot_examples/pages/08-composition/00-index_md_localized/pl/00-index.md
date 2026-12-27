# Kompozycja i ponowne wykorzystanie

Strony Python to zwykły kod Python. Metody, funkcje, importy i pętle umożliwiają budowanie użytecznego interfejsu z małych, czytelnych bloków. Strony JavaScript używają tego samego modelu kompozycji z funkcjami i importami modułów. Otwórz **Grouplets** aby eksplorować grupy widgetów do ponownego wykorzystania.

Zacznij od **Color Maker: jeden blok, trzy konteksty**. Buduje edytor RGB trzy razy dla tła, tekstu i cienia. Każda instancja otrzymuje inny
`datapath`; sam blok zna tylko ścieżki względne takie jak `^.red` i `.rgb`.

## Co sprawia, że blok można ponownie wykorzystywać?

- Przekaż węzeł Source rodziców do funkcji: określa, gdzie blok się znajduje.
- Wiąż wartości lokalne względnymi ścieżkami: rodzic określa, jakie Data wykorzystuje.
- Przekaż widoczne różnice jako argumenty, takie jak tytuł i wartości początkowe.
- Unikaj stałych identyfikatorów DOM i bezwzględnych ścieżek Data wewnątrz bloku.

Różne ścieżki danych dają niezależne wartości. Ta sama ścieżka danych celowo udostępnia wartości. Żadna z nich nie tworzy nowego typu widgetu ani nie wymaga rejestracji kolekcji. Kolekcja jest potrzebna w przypadku wnoszenia nowych składników runtime, a nie tylko ponownego wykorzystania funkcji, która tworzy istniejące węzły Source.

## Przenieś metodę do modułu

Wyodrębnij `color_rgb(self, pane, title, rgb)` z Color Maker do
`mywidgets.py`, usuń `self`i zachowaj niezmienioną treść. Następnie użyj zwykłego Pythona:

```python
from gramlot import Page as BasePage
from mywidgets import color_rgb

class Page(BasePage):
    def main(self, root):
        for name in ("first", "second", "third"):
            color_rgb(root.section(datapath=name), name, (128, 128, 128))
```

`mywidgets` musi być importowalne w środowisku serwera Python, jak każdy inny moduł Python. To kod projektowy, a nie moduł dostarczany przez Gramlot. Środowisko obejmuje `inputs` kolekcję używaną przez ten pomocnik; strona nie powtarza tej deklaracji. Jeśli ponownie wykorzystasz również wygląd Color Maker, dołącz jego CSS do zasobów strony.

W JavaScript wyeksportuj równoważną `colorRgb(pane, title, rgb)` funkcję z modułu i zaimportuj ją w module Page. Zachowaj również jawne jej zależności kolekcji i CSS. Żadna niestandardowa klasa Logic przeglądarki nie jest konieczna: istniejące suwaki, wiązania, dataFormula i krótka akcja przycisku Random zapewniają jej zachowanie.

W Color Maker pływająca paleta jest właścicielem wyboru i jej pojedynczej akcji Random. Wyodrębniony pomocnik RGB nie potrzebuje żadnego: nadal otrzymuje tylko swojego rodziców, tytuł i kanały początkowe. Kompletna strona również ładuje `layout` dla `floatingPane`.

## Animuj ten sam reaktywny model

**Sieve of Eratosthenes** dodaje czas do modelu: timer kontrolera wywołuje jeden krok algorytmu, ten krok aktualizuje Data, a binding zmieniają siatkę. Manual Step i odtwarzanie czasowe wywołują tę samą metodę. Start, Pause i Reset uwidaczniają tę separację; lekcja wyjaśnia interwał timera i jego cykl życia.

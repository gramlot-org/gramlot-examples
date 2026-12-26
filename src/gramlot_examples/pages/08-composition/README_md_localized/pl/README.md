# Composición i ponowne użycie

Strony Python są zwyczajnym kodem Python. Metody, funkcje, importy i pętle pozwalają na zbudowanie użytecznego interfejsu z małych, czytelnych bloków. Strony JavaScript używają tego samego modelu composición z funkcjami i importami modułów.

Zacznij od **Color Maker: jeden blok, trzy konteksty**. Buduje jeden edytor RGB trzy razy dla tła, tekstu i cienia. Każda instancja otrzymuje inny
`datapath`; sam blok zna tylko ścieżki względne takie jak `^.red` i `.rgb`.

## Co sprawia, że blok jest ponownie używalny?

- Przekaż węzeł Source nadrzędny do funkcji: określa, gdzie blok się znajduje.
- Wiąż wartości lokalne ze ścieżkami względnymi: element nadrzędny określa, które Data wykorzystuje.
- Przekaż widoczne różnice jako argumenty, takie jak tytuł i wartości początkowe.
- Unikaj stałych identyfikatorów DOM i absolutnych ścieżek Data wewnątrz bloku.

Różne datapaths dają niezależne wartości. Ta sama datapath celowo udostępnia wartości. Żaden z nich nie tworzy nowego typu widgetu ani nie wymaga rejestracji kolekcji. Kolekcja jest potrzebna, gdy przyczyniasz się do nowych komponentów środowiska uruchomieniowego, a nie po prostu aby ponownie wykorzystać funkcję, która tworzy istniejące węzły Source.

## Przenieś metodę do modułu

Wyodrębnij `color_rgb(self, pane, title, rgb)` z Color Maker do
`mywidgets.py`, usuń `self`i zachowaj jej treść bez zmian. Następnie użyj zwyczajnego Pythona:

```python
from gramlot import Page as BasePage
from mywidgets import color_rgb

class Page(BasePage):
    def main(self, root):
        for name in ("first", "second", "third"):
            color_rgb(root.section(datapath=name), name, (128, 128, 128))
```

`mywidgets` musi być importowalny w środowisku serwera Python, jak każdy inny moduł Python. To jest kod projektu, a nie moduł dostarczony przez Gramlot. Środowisko zawiera `inputs` kolekcję używaną przez ten helper; strona nie powtarza tej deklaracji. Jeśli ponownie użyjesz także wyglądu Color Maker, dołącz jego CSS do zasobów strony.

W JavaScript wyeksportuj równoważną `colorRgb(pane, title, rgb)` funkcję z modułu i zaimportuj ją w module Page. Zachowaj również jawne jej zależności kolekcji i CSS. Żadna niestandardowa klasa Logic przeglądarki nie jest konieczna: istniejące suwaki, wiązania, dataFormula i krótka akcja przycisku Random zapewniają jej zachowanie.

W Color Maker pływająca paleta jest właścicielem wyboru i jej jedynej akcji Random. Wyodrębniony helper RGB nie potrzebuje żadnego: wciąż otrzymuje tylko swojego rodzica, tytuł i kanały początkowe. Kompletna strona również ładuje `layout` dla `floatingPane`.

## Animuj ten sam reaktywny model

**Sito Eratostenesa** dodaje czas do modelu: timer kontrolera wywołuje jeden krok algorytmu, ten krok aktualizuje Data, a binding zmieniają siatkę. Manual Step i odtwarzanie czasowe wywołują tę samą metodę. Start, Pause i Reset czyniąobecną separację; lekcja wyjaśnia przedział czasowy timera i jego cykl życia.

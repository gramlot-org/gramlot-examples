# Zachowanie strony przy starcie i usuwaniu

**Spróbuj:** Porównaj ślad uruchomienia, zamroź gałąź i usuń ją. Obserwuj, które aktualizacje czekają na rozmrożenie i które czyszczenie jest uruchamiane podczas usuwania.

Uruchom i zatrzymaj gałąź, a następnie usuń ją. Dowiesz się, kiedy jej akcje cyklu życia są wykonywane i która praca kończy się wraz z tą gałęzią.

**Zastosowania:** Source, Data, kontrolery i cykl życia (0.2.0); układ modułu z 0.2.5.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Przewidź, kiedy gałąź się uruchomia i która praca kończy się po jej usunięciu.

**Przed tą lekcją:** [c03 · Logika nazwana](../01-logic/03-named_logic.md), [c06 · Kontroler przycisków](../02-actions/01-button_controller.md), [b08 · Zamrażanie](../../02-binding/01-paths_and_updates/04-freeze.md).

## Przeczytaj stronę

Ta sama gałąź zawiera trzy nazwane kontrolery. Każdy oznacza inny hak:

```python
observed.dataController(func="record", stage="init", _init=True)
observed.dataController(func="record", stage="built", _onBuilt=True)
observed.dataController(func="record", stage="start", _onStart=True)
```

Towarzysz przykładu dostarcza początkowy ślad i liczbę impulsów przed tymi hakami. `_init` instaluje początkowe zachowanie, `_onBuilt` następuje po pierwszej udanej kompilacji, i `_onStart` następuje po gotowości. Oddzielny kontroler timera używa `_timing=1` (sekundy). Opóźnienia haków, jeśli numeryczne, są milisekundami. Ślad i liczba impulsów to zwykłe Data, wyświetlane poza removowaną gałęzią.

Inspect znajduje gałąź po jej `nodeId` z `gramlot.src.builder.nodeById('observed')`, który rzuca po usunięciu gałęzi, a następnie używa `gramlot.dom.getDomNode(sourceNode)` i `getBaseSourceNode(domNode)` dla wyszukiwania tożsamości tylko do odczytu. Nie mutuje DOM. `nodeId` lokalizuje Source; oddzielny HTML `id` lokalizuje renderowany element.

## Spróbuj i przewidź wynik

1. Otwórz stronę: Ślad haków staje się `init → built → start`. Licznik Data ticks zaczyna się od 1, ponieważ timer również ma `_onStart=True`.
2. Naciśnij Inspect: oczekuj `Source → DOM → same Source`.
3. Zamroź; czekaj dwie sekundy. Zarówno licznik Data ticks, jak i liczba już zbudowana wewnątrz gałęzi nadal rosną. Zamrażanie opóźnia rzutowanie strukturalne Source, nie aktualizacje już powiązanego tekstu.
4. Rozmroź: trzy haki nie są ponownie dodawane. Porównaj b08, gdzie oczekujące usunięcia strukturalne pojawiają się przy rozmrażaniu.
5. Usuń gałąź i czekaj dwie sekundy: jej DOM znika, ślad haków pozostaje niezmieniony i impulsy się zatrzymują. Anulowanie timera obserwuje się ze zatrzymanego licznika; strona nie wymyśla haka usuwania. Inspect teraz zgłasza `Source branch absent`. Przeładuj, aby przywrócić oryginalną gałąź.

## Zmień to i sprawdź się

Zmień `_timing=1` na 2 w deklaracji timera Pythona (lub `_timing: 2` w JS), a następnie przeładuj.

**Odpowiedź:** początkowy start nadal dodaje jeden impuls; kolejne impulsy są mniej więcej dwie sekundy od siebie. Nie zmieniaj `_onStart` na 2 oczekując sekund: jego numeryczne opóźnienie używa milisekund.

Zaawansowane: zamarznij, następnie usuń gałąź przed rozmrożeniem. Znaczniki Data zatrzymują się, mimo że zamrożony DOM pozostaje widoczny. Inspektor raportuje, że Source jest nieobecny. Przyciski nie znajdują już usuniętej gałęzi Source, więc załaduj ponownie, aby zresetować tę próbę. Użyj licznika Data jako dowodu czyszczenia, a nie tego, czy stare piksele są jeszcze widoczne.

## Ten sam przykład na różnych etapach

b08 wprowadził zamrożoną gałąź wizualną. Ta lekcja odwiedzą ją ponownie z wyraźnymi obserwacjami cyklu życia. `_timing` zarządza powtórzonym planowaniem i anulowaniem kontrolera, jak w e13: brak uchwytu timera strony lub `clearInterval` jest potrzebny. Wyszukiwanie Source/DOM jest diagnostyczne; nie wprowadza innego systemu stanu.

## Limity i następny krok

Zamrażanie odkłada projekcję strukturalną i pracę wstawienia/przebudowy; istniejące węzły nadal podążają za Data. Usunięcie gałęzi różni się od jej ukrycia. Ta strona używa nazwanej Logic; nie wynaleziono nowego hooka cyklu życia ani implementacji timera. Pełne usunięcie strony kończy również jej dostawców. Późne uruchomienie i wstawienie podczas zamrożenia to zaawansowane przypadki umowy, nie dodatkowe kroki potrzebne do podstawowego śladu.

Kontynuuj z [c16 · Projekcja atrybutów](03-attribute_projection.md). Patrz także [przewodnik wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080) zawiera pełną umowę.

**Dane przykładowe:** `02-lifecycle_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScript. Domyślne interfejsy inicjują stan interfejsu użytkownika; wiązania obsługują późniejsze edycje.

</details>

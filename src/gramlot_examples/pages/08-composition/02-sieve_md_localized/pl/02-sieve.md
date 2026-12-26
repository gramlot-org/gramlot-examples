# Sito Eratostenesa

**Spróbuj:** Naciśnij Krok, aby odkryć 2, a następnie ponownie, aby skreślić 4. Uruchom wykonuje tę samą operację; Pauza zachowuje postęp, a Resetuj przywraca siatkę, zachowując wybraną prędkość.

Ten przykład edukacyjny znajduje wszystkie 25 liczb pierwszych od 1 do 100. Zaczyna się **wznowione**.
Limit jest celowo ustalony, aby strona mogła zbudować 100 komórek w jednej pętli; lekcja koncentruje się na reaktywnym stanie i harmonogramie, a nie na dynamicznym konstruowaniu siatki.

## Spróbuj

1. Naciśnij **Krok**: 2 staje się liczbą pierwszą. Naciśnij ponownie: 4 staje się liczbą złożoną.
2. Naciśnij **Uruchom**. Obrysowana komórka i wiadomość wyjaśniają bieżącą operację.
3. Zmień **Sekundy na krok**: mniejszy interwał gra szybciej.
4. Naciśnij **Pauza**: kolory, bieżąca pozycja i liczniki pozostają na miejscu.
5. Użyj **Krok** aby przejść jedną operację, lub **Uruchom** aby wznowić.
6. Naciśnij **Resetuj**, również podczas odtwarzania: odtwarzanie się zatrzymuje, 1 jest wykluczone, i
   wszystkie pozostałe komórki powracają do stanu początkowego. Wybrana prędkość jest zachowana.

Uruchom i Krok są wyłączone podczas odtwarzania i po zakończeniu. Pauza jest włączona tylko podczas odtwarzania. Resetuj jest zawsze dostępny. Legenda, skreślone liczby złożone, obrys bieżącej komórki i komunikat wyjaśniający uzupełniają kolory.

## Timer → Data Bag → bindings → widoczny stan

Deklaracja Python zawiera cały mechanizm planowania:

```python
main_content.dataFormula(
    ".interval", "running ? delay : 0",
    running="^.running", delay="^.delay", _init=True)
main_content.dataController(func="step", _timing="^.interval")
```

`_timing` wynosi **sekund**. Wartość dodatnia planuje powtarzane wywołania kontrolera; zero je zatrzymuje. Uruchom ustawia `.running` na true; Pauza ustawia to na false. Formuła zamienia te wartości i wybraną `.delay` na interwał kontrolera. Zmiana tego interwału restartuje timer. Timery przeglądarki planują dyskretne kroki, a nie precyzyjne ramki w czasie rzeczywistym; zajęta lub tła karta może je opóźnić.

Zarówno timer, jak i przycisk Krok wywołują **tę samą `Logic.step(node)` metodę**.
Algorytm nie musi wiedzieć, czy osoba czy timer go wywołała. Przycisk ręcznego Kroku jest wyłączony podczas odtwarzania, zachowując jedno źródło postępu.

Jedna operacja algorytmu zapisuje klasyfikację w Data:

```javascript
node.SET(`.cells.n${multiple}`, 'composite');
```

Każda komórka została napisana raz, z klasą powiązaną z tą wartością:

```python
grid.span(str(number),
          class_=f"^.cells.n{number}:sieve-cell sieve-{{}}")
```

Gdy `sieve.cells.n4` staje się `composite`, binding generuje klasy
`sieve-cell sieve-composite`. CSS dostarcza wygląd. Kolejne binding na
`aria_current` obrysowuje przetwarzaną liczbę. **Nie ma zapytań DOM, zamiany komórek, ręcznego przerysowania ani pętli animacji CSS.** Widoczna animacja to sekwencja reagowania na zmiany w Data Bag.

Framework jest właścicielem timera kontrolera i usuwa go wraz ze swojego węzła Source. Przykład nie tworzy niezależnego `setInterval` ani mechanizmu czyszczenia.

## Algorytm i jego stan

`reset()` tworzy świeży Bag klasyfikacji komórek. To pochodzi ze stanu algorytmu, nie z danych próbki serwera, więc jest inicjalizowany nazwaną operacją resetowania. Stan jest jawny:

| Data | Znaczenie |
| --- | --- |
| `cells.n1` … `cells.n100` | `pending`, `prime`, `composite`lub `excluded` dla 1 |
| `prime` | Liczba pierwsza, której wielokrotności są odwiedzane; 0 przed pierwszym krokiem |
| `multiple` | Następna wielokrotność do skreślenia |
| `current` | Komórka wyróżniona w siatce; 0 gdy żadna |
| `count`, `steps` | Odkryte liczby pierwsze i ukończone operacje algorytmu |
| `running`, `done` | Stan odtwarzania i ukończenia |
| `delay`, `interval` | Wybrana prędkość i efektywny interwał timera |
| `message` | Wyjaśnienie ostatniej operacji |

`step()` oznacza jedną wielokrotność lub znajduje następną oczekującą liczbę i oznacza ją jako liczbę pierwszą. Wielokrotności zaczynają się od kwadratu liczby pierwszej: mniejsze już mają mniejszy współczynnik pierwszy. Niektóre liczby złożone są napotkane ponownie przez późniejsze liczby pierwsze; to jest nieszkodliwe, a zarys/wiadomość pokazują operację. Liczby pierwsze, których kwadraty przekraczają 100, nie wymagają dalszych uderzeń. Ukończenie zatrzymuje timer automatycznie.

## Przeczytaj i ponownie użyj kod

Strona Python rozdziela `controls()`, `grid()` i `explanation()`. Pasująca Strona JavaScript deklaruje równoważne Source. Ta **ta sama klasa Logic przeglądarki** służy obu wersji: `reset`, `start`, `pause`i `step` są pokazane w poniższym źródle JS. Nie ma ukrytej implementacji algorytmu Python ani żadnego wywołania serwera na każdy takt.

Wszystkie ścieżki Data są względne do `sieve` kontekstu. Kontrolki i siatka ilustrują tę samą compositioną opartą na kontekście co Color Maker. W przypadku instancji obok siebie również usuń lub sparametryzuj jawne identyfikatory przycisków w przykładzie; samo przeniesienie Data nie powoduje, że stałe identyfikatory HTML są unikalne.

# Plac zabaw dla zagnieżdżonych regionów

**Spróbuj tego:** Przesuń jeden suwak rozmiaru, a następnie przeciągnij odpowiadający mu rozdzielacz. Oba aktualizują ten sam wymiar; zagnieżdżone poziomy zachowują własne rozmiary.

To mała przestrzeń robocza klienta z kilkoma układami wewnątrz. Jest celowo bardziej zaangażowana niż pierwsze przykłady: nawigacja, szczegóły, edytor i dane wyjściowe wymagają miejsca. Suwaki pozwalają zobaczyć, który kontener zajmuje który obszar.

Jeśli strona wydaje się skomplikowana na pierwszy rzut oka, zacznij od jednego suwaka. Nie musisz rozumieć całej organizacji na raz.

## Spróbuj

Przesuń suwak rozmiaru jednego regionu trochę, a następnie z powrotem. Śledź ruchomą granicę. Należy do zewnętrznej przestrzeni roboczej czy do układu wewnątrz niej? Powtórz z suwakiem na innym poziomie.

Następnie przeciągnij ten sam separator. Jego suwak porusza się natychmiast: oba elementy sterujące aktualizują tę samą liczbę. Otwórz Inspektora na Data, aby śledzić `regions.outer.left` podczas przesuwania suwaka szerokości Nawigacji lub jego separatora. Spróbuj również zagnieżdżonego regionu.

Teraz wprowadź nazwę klienta i notatkę. Zmień również datę lub opcję dostawy. Poszukaj miejsc, gdzie te wartości się powtarzają. To są widoki wspólnych Danych, a nie osobne kopie klienta.

Przesuń suwaki ponownie. Regiony stają się szersze, węższe, wyższe lub krótsze, podczas gdy Twoje edycje pozostają. Zamknij jedną szufladę, zmień układ innego obszaru i otwórz go ponownie. Ukrycie panelu nie spowodowało usunięcia jego zawartości.

Na koniec spróbuj kontrolek projektowania i promienia narożnika. Zmieniają one wygląd, podczas gdy ta sama przestrzeń robocza klienta pozostaje aktywna.

## Jak liczba staje się rozmiarem

Suwak i region używają zwykłego wskaźnika do tej samej liczby. Numeryczne szerokości i wysokości regionów to piksele; borderContainer konwertuje je wewnętrznie na CSS. Przeciągnięcie separatora zapisuje ograniczoną liczbę przez wiązanie, dzięki czemu suwak natychmiast podąża.

```python
sliders.horizontalSlider(value="^regions.outer.left", min=90, max=240, step=1, live=True)
nav = outer.borderContainer(region="left", width="^regions.outer.left",
                            splitter=True, minSize=90, maxSize=240)
```

Każdy suwak rozmiaru używa `step=1`. Koryguje również liczby otrzymane przez wiązanie: ułamkowy pomiar separatora, taki jak `176.73` staje się `177` w Data, a następnie panel i etykieta podążają za tą samą wartością. W Inspektorze ustaw `regions.outer.left`
na `176.73` i obserwuj, jak się ustabilizuje na `177`. Suwak zapisuje tylko w przypadku konieczności korekty; liczba już na siatce kroków nie jest ponownie zapisywana.

Nie ma sufiksu formatowania ani kontrolera synchronizacji. `regions` to po prostu gałąź Data wybrana przez ten przykład; to nie jest specjalny parametr kontenera. Wszystkie siedem powiązań wspólnego rozmiaru można znaleźć w **Kod**.

Zagnieżdżone kontenery nadal mają prostą odpowiedzialność: każdy układa swoje bezpośrednie elementy podrzędne. Kontener zewnętrzny nie oblicza pozycji każdego pola wewnątrz edytora.

## Co wziąć do własnej strony

Zbuduj układ zewnętrzny najpierw, a następnie daj regionowi jego własny kontener tylko wtedy, gdy potrzebuje niezależnych obszarów. Połącz rozmiary z Data, jeśli użytkownicy lub logika aplikacji muszą nimi sterować. Zwykłe splittry wystarczą, gdy chcesz tylko, aby ludzie mogą zmienić rozmiar poprzez przeciągnięcie.

**Przykładowe dane:** `05-nested_lab_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjalizują stan interfejsu użytkownika; powiązania obsługują późniejsze edycje.

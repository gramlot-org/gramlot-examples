# Syntezator

> **Co się nauczysz**
>
> Zbuduj instrument z Data. Klawiatura zapisuje przytrzymane nuty, pokrętła zapisują
> parametry dźwięku, a moduł Logic zamienia te wartości na dźwięk przez Web Audio. Szuflady, drzewo i
> dwa wykresy uzupełniają obszar roboczy.

## Spróbuj

Kliknij klawisz. Pozycja pionowa ustawia intensywność: górna część klawisza jest cicha, a dolna krawędź jest głośna. Przytrzymaj przycisk i poruszaj się w górę i w dół, aby zmienić intensywność brzmiącej nuty. Przesuń się przez klawisze, aby zagrać glissando.

Kliknij syntezator raz, aby dać mu fokus klawiatury. Następnie baw się klawiszami komputera:
`A S D F G H J K L ;` to białe klawisze od C4, a `W E T Y U O P` to czarne klawisze. Kilka klawiszy brzmi razem. Przytrzymaj Shift, aby utrzymać nuty brzmiące: zwolnienie Shift je zwalnia. Z i X transponują całą klawiaturę o oktawę w dół lub w górę.

W przykładzie Python lub JavaScript przytrzymaj **A** podczas przeciągania **Joystick**.
Przesuń w lewo lub prawo, aby uzyskać tremolo (pulsujący głos), w górę lub w dół, aby uzyskać dodatkowe vibrato (pulsująca wysokość), lub po przekątnej, aby uzyskać oba efekty. **Rate Hz** kontroluje oba efekty. Zwolnij joystick, przytrzymując nutę, aby usłyszeć powrót oryginalnego dźwięku.

Wybierz dźwięk w szufladzie **Sounds** po lewej stronie. Otwórz **Sound** po prawej stronie, aby połączyć trzy oscylatory, a następnie zapisz wynik: pojawia się w sekcji My sounds. Otwórz **Scope** w dolnej części, aby zobaczyć przebieg, harmoniczne i figurę Lissajous wyjścia.

## Data napędza dźwięk

Główny kontener ma `datapath="keyboard"`. Wszystkie ścieżki poniżej są względne do niego.

- `.held` zawiera jeden węzeł dla każdej wciśniętej nuty, na przykład `n60` dla klawisza ekranu C4. Jego wartość
  to intensywność, od 1 do 127. Mysz, klawisze komputera i Shift zapisują tę gałąź.
- `.synth` zawiera dźwięk: otoczkę, filtr, vibrato, głośność, balans i trzy warstwy poniżej
  `.synth.layers`. Pokrętła i pola oscylatora wiążą się z tymi wartościami.
- `.stick` przechowuje aktualną pozycję joysticka poza zapisanym dźwiękiem. Natywne
  `slider2d(point="^.stick", variant="joystick")` zapisuje oba współrzędne w jednym Bag.
  Krzywa kwadratowa zapewnia dokładną kontrolę w pobliżu środka. Połowa ruchu daje
  25% tremolo na osi X lub 25 dodatkowych centów na osi Y. Oba kierunki używają tej samej głębi.
  Przy zwolnieniu, `returnSpeed=200` i `returnEasing="ease-out"` przywracają obie osie do zera.
- `.transpose` to pokrętło Octave, od −2 do +2.

Klawisze zapalają się przez ich `class` atrybut: `^.held.n60:={} ? 'key white on' : 'key white'`. Żaden handler nie zmienia klas DOM.

## Jeden Logic dla trzech stron

Strony Python i JavaScript zawierają joystick. Strona Rust używa samych pokręteł. Wszystkie trzy używają logiki przeglądarki w `03-synthesizer_aux.js`.

Procedury obsługi klawisza i myszy mają jeden wiersz i wywołują metodę Logic, na przykład
`connect_onpointerdown="gramlot.logic.keyboardPress(this, event)"`. `this` jest węzłem Source, więc metoda pisze Data ze ścieżkami względnymi. `keyboardPress`, `keyboardGlide` i `keyboardRelease` obsługują myszą; `computerKey` obsługuje klawisze komputera, Shift i oktawę.

Kontrolery wywołują pozostałe metody przy użyciu `func`:

- `syncVoices` uruchamia się, gdy `.held` zmienia się. Uruchamia jeden głos dla każdej nowej nuty i zwalnia
  głosy, których nuta opuściła gałąź. Zmieniona intensywność na brzmiącej nucie przesuwa jej wzmocnienie w
  około 15 ms.
- `updateSynth` uruchamia się, gdy pokrętło dźwięku lub joystick się porusza. Zmienia współdzielone węzły audio
  również podczas brzmienia nut.
- `listPresets`, `selectSound` i `savePreset` zarządzają biblioteką dźwięków.

`=` odczytuje wartość bez przekształcania jej w trigger. `syncVoices` uruchamia się zatem tylko dla zmian nut, i odczytuje bieżący dźwięk, gdy głos się uruchamia.

## Wykres audio

Każdy głos mieszać swoje aktywne warstwy w jedną obwiednię. Wszystkie głosy przechodzą następnie przez filtr dolnoprzepustowy, głośność, balans stereo, kompresor i analizator. Jeden oscylator niskoczęstotliwościowy napędza zarówno rozstrajanie każdego głosu, jak i wzmocnienie głośności. Przy pełnym tremolo wzmocnienie oscyluje od ciszy do wybranej głośności. Przy pełnym vibrato joystick dodaje 100 centów do ustawienia pokrętła. Kompresor utrzymuje akord poniżej zniekształcenia.

Przeglądarki uruchamiają audio tylko wewnątrz gestu użytkownika. Procedury obsługi wywołują `unlockAudio()` najpierw: utwarza kontekst audio i wznawia go, gdy jest zawieszony.

## Biblioteka dźwięków

Szuflada **Dźwięki** jest `tree` na `.library`. `buildLibrary` pisze jedną gałąź dla każdej kategorii fabryki i gałąź Moje dźwięki dla dźwięków zapisanych w tej przeglądarce. Wybrana ścieżka trafia do
`.librarySelection`. `selectSound` pisze każdą wartość tego dźwięku pod `.synth`, a widgety postępują zgodnie z ich wiązaniami. Zapisane dźwięki pozostają w magazynie przeglądarki tej witryny.

## Zakresy

Szuflada Scope podąża za ostatnią zagraną nutą. `watchScope` odczytuje analizator co najwyżej co 50 ms wraz z brzmieniem nuty i pisze dwie tablice.

- **Przebieg** pokazuje ostatnie trzy okresy nuty. Okno zaczyna się tam, gdzie sygnał
  przekracza zero w górę, więc kształt pozostaje nieruchomy. Jeden oscylator sinusoidalny pokazuje sinusoidę; Saw pokazuje
  piłę; dwa rozstrojone oscylatory pokazują uciążenie.
- **Harmoniczne** pokazuje harmoniczne od 1 do 16 nuty, względem najsilniejszej. Sinusoida ma jeden
  bar. Fala piłokształtna zawiera każdy harmoniczny, na poziomie 1/n. Fala prostokątna zawiera tylko harmoniczne nieparzyste.
  Obniż Cutoff, aby zobaczyć, jak filtr usuwa górne słupki.
- **Lissajous** rysuje wyjście na osi X w stosunku do tego samego wyjścia w ćwierć okresu później na osi Y. Sinus
  rysuje okrąg; każda inna fala rysuje swoją figurę. Dwa rozstrojone oscylatory powodują, że
  figura obraca się powoli, a vibrato powoduje jej pulsowanie. SVG `polyline` wiąże `points` do
  `.scope.lissajous.points`: Logic zapisuje punkty, a żaden handler nie rysuje na DOM.

Trzy oscyloskopy używają najwyższego szczytu bieżącej nuty jako swojej skali. Kurczą się wraz z phase-outem i wracają do 0 w ciszy.

Fala wykorzystuje wykres liniowy uPlot z przykładu mikrofonu. uPlot rysuje tylko linie, więc harmoniczne używają wykresu słupkowego ECharts. Wspólny plik Data ustawia opcje serii i początkowy krok fali dla wszystkich trzech serwerów.

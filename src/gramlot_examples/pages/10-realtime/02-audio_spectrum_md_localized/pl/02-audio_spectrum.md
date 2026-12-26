# Analiza mikrofonu

> **Co się dowiesz**
>
> Połącz źródło danych przeglądarki na żywo z udostępnionymi wykresami: analizator audio zapisuje
> przebieg i spektrum jako tablice numeryczne w Data, a wykresy obserwują te wartości.

## Spróbuj

Naciśnij **Odtwórz** i udziel dostępu do mikrofonu. Mów lub wydaj dźwięk: przebieg pokazuje amplitudę w czasie, a spektrum pokazuje energię według częstotliwości. Naciśnij **Stop** aby zwolnić mikrofon. HTTPS lub localhost jest wymagany.

## Prześledzenie kodu

`main()` deklaruje kontrolki i panele wykresów. `audioAnalyser` obsługuje przechwytywanie mikrofonu i publikuje jego wyjścia poprzez powiązania. Wykresy czytają te same ścieżki Data; przykład nie rysuje próbek kodem DOM aplikacji.

Rozmiar FFT kontroluje okno analizy i rozdzielczość częstotliwości. Szybkość odświeżania kontroluje, jak często próbki docierają do wykresów. Skala dB jest względna do sygnału cyfrowego, nie kalibrowana do ciśnienia akustycznego. Przetwarzanie mikrofonu przeglądarki może wpłynąć na pomiary.

## Prywatność i cykl życia

Przechwytywanie rozpoczyna się dopiero po naciśnięciu Odtwórz. Dźwięk pozostaje w przeglądarce: ten przykład go nie rejestruje ani nie przesyła. Stop zwalnia przechwytywanie. Uprawnienia do mikrofonu i dostępne urządzenia zależą od przeglądarki i systemu operacyjnego.

## Czytaj obok przykładu na żywo

Przeciągnij etykietę karty Przykład, Wyjaśnienie lub Kod poza pasek, aby ułożyć pływające panele obok siebie. Zamknij pływające okno, aby powrócić jego panel do karty.

## Jeden węzeł na migawkę

Każdy wynik to jeden węzeł Data zawierający tablicę. Z rozmiarem FFT 1024, przebieg zawiera 1024 liczby, a spektrum zawiera 512; to nie są 1536 węzłów Bag. Każda klatka zastępuje tablice, aktywując istniejące powiązania. Wykresy zachowują instancje komponentów i renderera. Pusta tablica oznacza brak próbek.

`signal_chart()` ponownie używa tej samej deklaracji dla obu wykresów. `rowMode="samples"`
wybiera udostępnione wejście tablicy. X to indeks próbki pomnożony przez `sampleStep`: 1000 / częstotliwość próbkowania daje milisekundy; częstotliwość próbkowania / rozmiar FFT daje hertz. Formuły są uruchamiane przed renderowaniem (`_init=True`), dostarczając skok 1 do momentu, gdy capture dostarczy częstotliwość próbkowania. Wspólny plik Data ustawia początkowy stan zatrzymania, poziom widma i opcje serii dla wszystkich trzech serwerów. Dopóki analizator nie opublikuje pierwszej klatki, wykresy wyświetlają „Brak danych do wyświetlenia“. Wartości widma poniżej skonfigurowanego poziomu, łącznie z ciszą, stają się −100 dB. Opcje serii pozostają małą torbą konfiguracyjną, oddzieloną od próbek. Przykład używa `chartView` bezpośrednio: konfiguracja ChartPane oparta na wierszach nie ma zastosowania do tych migawek sygnału.

## Stabilne osie

Amplituda przebiegu pozostaje między -1 a +1; widmo pozostaje między minimumDb a 0 dB. Cicha i głośna migawka pozostają zatem wizualnie porównywalne.
`sampleMin` i `sampleMax` ustawiają te zakresy w komponencie wykresu wspólnego. Zasięg poziomy zmienia się tylko wraz z rozmiarem FFT lub częstotliwością próbkowania, nigdy z amplitudą sygnału.


## Kontekst czyni blok wielokrotnego użytku

Główny kontener ma `datapath="audio"`. Jego elementy sterujące i analizator używają względnego wiązania, takiego jak `^.running` i `^.waveform.samples`. Każdy wykres otrzymuje kontener z własną ścieżką danych względem: `.waveform` lub `.spectrum`. Wewnątrz
`signal_chart`nazwy nigdy się nie zmieniają: `.samples`, `^.step` i `^.options`. Przeniesienie kontenera powoduje przeniesienie jego kontekstu Data; pomocnik nie konstruuje ścieżek ani nie zna nazwy swojej instancji. Tablice próbek zatem znajdują się w
`audio.waveform.samples` i `audio.spectrum.samples`.

Dwa selektory numeryczne używają tego samego schematu: `.fftSize` i `.frameRate` to konteksty instancji; `number_choice` odczytuje `.choice` i oblicza `.value`.

# Interaktywne laboratorium sygnałów

Czy dwie fale mogą się zniszczyć? Ustaw oba źródła na Sinusoidę przy 3 Hz i amplitudzie 0,80. Ustaw A na 0° i B na 180°, przy zerowych kontrolkach szumu. Wybierz **Sumę**. Poszczególne wykresy nadal oscylują, ale szczyt mieszanego sygnału zaokrągla się do 0,000. Przesuń B z powrotem na 0°, a szczyt osiąga 1,600.

## Spróbuj

- Wybierz do czterech generatorów. Zmiana liczby generatorów zachowuje ustawienia nieaktywnych generatorów. **Odejmij od A** oblicza A − B − C − D dla czterech wejść. **Pomnóż** i **Średnia** również działają próbka po próbce.
- Porównaj falę sinusoidalną 16 Hz z 64 i 512 próbkami na sekundę. Każde okno obejmuje jedną sekundę. Częstotliwość próbkowania zmienia liczbę punktów, niezależnie od prędkości animacji. Ostre krawędzie są próbkowane bezpośrednio i mogą powodować aliasing.
- Przesuń wskaźnik po krzywej. Wszystkie wykresy następują po tej samej osi czasu. Skale wejściowe są ustalone na ±1,5. Wyjście zmienia się, aby dopasować wynik.
- **Animuj** przesuwa okno o jedną setną sekundy co 100 ms. Wstrzymaj, aby porównać ślady. Szum jest deterministyczny i powtarza się z oknem.
- Wybierz gniazdo i **Zapisz**. Zmień przebieg lub załaduj stronę ponownie i wybierz **Przywróć**. Trzy gniazda znajdują się w tej przeglądarce dla aktualnego pochodzenia. Przywracanie wstrzymuje animację i rekonstruuje próbki na podstawie zapisanych parametrów i pozycji.

## Jak to działa

Ten sam generator jest zamontowany w `lab.a` poprzez `lab.d`. Każdy z nich używa ścieżek względnych dla swoich parametrów, podsumowania, próbek i stylizacji. Formuła obserwuje lokalny Bag parametrów. Próbkownik, zegar i grupa kursorów są celowo udostępniane poprzez `lab.mix.rate`, `lab.offset`, `lab.step` i `lab.cursor`.

Mikser obserwuje cztery tablice próbek, aktywną liczbę i operację. Jego wynik steruje zarówno wykresem, jak i szczytem bezwzględnym. Spróbuj **Zdalnego sterowania sygnałem** aby zmienić te same wejścia ze drugiej strony.

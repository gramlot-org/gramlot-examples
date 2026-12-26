# Zsynchronizowane wykresy

Odczytaj dwa pomiary w tej samej sekundzie za pomocą współdzielonego kursora X.

## Spróbuj

Przesuń się po górnym wykresie do sekundy 6. Dolny wykres podąża w tej samej pozycji X. Odczytaj 16 m/s i 89 W na ich oddzielnych skalach. Wybierz **Oddzielnie** i przesuń ponownie. Wybierz **Połączone** aby przywrócić śledzenie.

## Jak to działa

Oba widoki odczytują te same wiersze. Pierwszy wiąże swoje opcje silnika z `^.options`, drugi z `^.peer`. Selektor zmienia tylko `.peer.syncKey`. Pasujące klucze łączą kursory X. Każdy wykres zachowuje własną skalę Y.

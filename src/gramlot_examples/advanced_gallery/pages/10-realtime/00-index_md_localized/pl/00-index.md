# Czas rzeczywisty

Na tych stronach widać Dane zmieniające się wiele razy na sekundę oraz wykresy śledzące je poprzez zwykłe wiązania danych.

- **Interaktywne laboratorium sygnałów** miesza do czterech fal i wykreśla wynik.
- **Zdalne sterowanie sygnałem** wysyła ustawienia do laboratorium w iframe i odczytuje z powrotem wartość szczytową.
- **Przesyłanie sinusoid:** timer przeglądarki zastępuje najstarszą z 600 próbek
  w Bag; wspólny wykres rysuje się ponownie z Danych.
- **Analiza mikrofonu:** przeglądarka przechwytuje próbki mikrofonu na żądanie
  i aktualizuje wykresy przebiegu i spektrum. Dźwięk pozostaje w przeglądarce.
- **Monitor systemu** (Galerie Python z `system-monitor` dodatkowo):
  serwer odczytuje dane CPU, pamięci, procesu, dysku i sieci przy użyciu psutil i
  dostarcza je do mobilnych paneli pulpitu nawigacyjnego.

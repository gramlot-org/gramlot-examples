# Czas rzeczywisty

Te strony pokazują Data, która zmienia się wiele razy na sekundę, oraz wykresy, które śledzą ją poprzez zwykłe wiązania danych.

- **Przesyłane strumieniowo fale sinusoidalne:** timer przeglądarki zastępuje najstarszą z 600 próbek
  w Bag; wspólny wykres rysuje się ponownie na podstawie Data.
- **Analiza mikrofonu:** przeglądarka przechwytuje próbki mikrofonu na żądanie
  i aktualizuje wykresy przebiegu i widma. Dźwięk pozostaje w przeglądarce.
- **Syntezator:** przytrzymane klawisze i pokrętła zapisują Data; jeden moduł Logic odtwarza
  nuty za pomocą Web Audio i pokazuje dane wyjściowe w tych samych wykresach.
  Przesuń joystick w lewo lub prawo dla tremolo i w górę lub w dół dla vibrato.
- **Monitor systemu** (Galerie Python z `system-monitor` dodatkowym):
  serwer odczytuje dane CPU, pamięci, procesów, dysku i sieci za pomocą psutil i
  dostarcza je do paneli ruchomego pulpitu nawigacyjnego.

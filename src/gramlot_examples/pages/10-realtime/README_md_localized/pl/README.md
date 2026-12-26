# Czas rzeczywisty

Na tych stronach widać dane, które zmieniają się wiele razy na sekundę, oraz wykresy, które je śledzą poprzez zwykłe powiązania danych.

- **Fale sinusoidalne przesyłane strumieniowo:** Timer przeglądarki zastępuje najstarszą z 600 próbek
  w obiekcie Bag; udostępniony wykres jest przerysowywany z danych.
- **Analiza mikrofonu:** przeglądarka przechwytuje próbki mikrofonu na żądanie
  i aktualizuje wykresy przebiegu i spektrum. Dźwięk pozostaje w przeglądarce.
- **Monitor systemowy** (galerie Python z `system-monitor` rozszerzeniem): serwer
  odczytuje dane CPU, pamięci, procesów, dysku i sieci za pomocą psutil i
  dostarcza je do mobilnych paneli pulpitu nawigacyjnego.

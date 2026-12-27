# Przyciski rozwijane i menu poleceń

**Spróbuj tego:** Otwórz Eksport i wybierz CSV. Powtórz z wciśniętym Shift: polecenie staje się również akcją główną. Element niedostępny nie może się wykonać.

Główna powierzchnia się wykonuje; strzałka otwiera menu. Shift+wybór polecenia wykonuje je i ustawia jako domyślne.

**Zastosowania:** wbudowane komponenty poleceń, Source, Data i wspólny silnik akcji. Brak punktów końcowych ani bazy danych.

<details>
<summary>Więcej szczegółów</summary>

`dropDownButton` to jedno podzielone polecenie: główna powierzchnia nigdy nie otwiera swojego menu. Strzałka je otwiera; klawisze strzałek, Home/End i Escape nawigują lub je zamykają. Normalne zaznaczenie tylko się wykonuje; Shift+zaznaczenie wykonuje i zmienia domyślną akcję/podpis. `persist=True` wymaga stabilnego identyfikatora i zapisuje kod elementu dla tego adresu URL strony w magazynie przeglądarki. Nic wykonywalnego nie jest przechowywane. Na urządzeniu dotykowym zwykłe zaznaczenie się wykonuje; ustawienie domyślnego wymaga obecnie Shift. To jest lokalne płaskie menu, bez menu zagnieżdżonych ani pasków przycisków.

**Przykładowe dane:** `03-dropdown_button_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScript. Domyślne ustawienia interfejsu inicjują stan interfejsu użytkownika; powiązania obsługują późniejsze edycje.

</details>

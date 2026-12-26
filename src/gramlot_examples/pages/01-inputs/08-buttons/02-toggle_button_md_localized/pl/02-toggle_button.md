# Przyciski przełączania i stan zaznaczenia

**Spróbuj tego:** Przełącz Enabled i porównaj jego pole wyboru. Następnie spróbuj Read only i Disabled: stan polecenia i możliwość jego edycji to osobne kwestie.

Przycisk polecenia i pole wyboru dzielą wartość logiczną. LED i aria-pressed obserwują Data.

**Wykorzystuje:** wbudowane komponenty poleceń, Source, Data i współdzielony silnik akcji; przykład przełącznika wykorzystuje również dane wejściowe i układ. Bez punktów końcowych ani bazy danych.

<details>
<summary>Więcej szczegółów</summary>

`toggleButton(value="^enabled")` zapisuje wartość logiczną przez współdzielony adapter Data. LED i aria-pressed ujawniają bieżący stan; Space i Enter aktywują natywny przycisk wewnętrzny. Stan zmienia się przed opcjonalnym działaniem; potwierdzenie działania nie cofa zmiany stanu. Readonly i disabled blokują przełączanie przez użytkownika, ale zewnętrzne Data mogą nadal zmienić stan.

**Przykładowe dane:** `02-toggle_button_data.tytx` dostarcza początkową Bag w Python i JavaScript. Domyślne ustawienia interfejsu inicjują stan interfejsu użytkownika; wiązania obsługują późniejsze edycje.

</details>

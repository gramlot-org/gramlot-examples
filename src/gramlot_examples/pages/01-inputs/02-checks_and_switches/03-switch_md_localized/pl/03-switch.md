# Wyświetlanie wartości logicznej jako przełącznika

**Spróbuj:** Kliknij przełącznik lub ustaw fokus i naciśnij spację. Zwykłe pole wyboru również śledzí tę wartość logiczną; porównaj zachowanie trybu tylko do odczytu i wyłączonego.

Przełącznik i pole wyboru wspóldzielą jedną wartość logiczną. Porównaj ich wygląd, podpisy i stan tylko do odczytu.

**Wykorzystuje:** kolekcje wejść i układu 0.3, labelbox oraz powiązania Source/Data. Brak bazy danych, usługi zapisywania formularzy ani punktów końcowych.

<details>
<summary>Więcej szczegółów</summary>

`checkbox(mode="switch")` zachowuje istniejącą wartość logiczną, labelbox, walidację i natywną edycję pola wyboru. Jego wewnętrzne wejście uwidacznia `role="switch"`; spacja przełącza go. `readonly` i `disabled` uniemożliwiają zmiany. Tryb domyślny pozostaje `checkbox`. Pierwszy przełącznik wykorzystuje `switch_color="^switch_color"`początkowy kolor fioletowy. Zmień tę wartość Data, aby zmienić kolor aktywnego toru; ustaw ją na null, aby przywrócić motyw. Stan wyłączony i pozostałe przełączniki zachowują kolory motywu. W przeciwnym razie kolory podążają za motywem, a tryb dotykowy powiększa obszar kalikowy podpisu.

</details>

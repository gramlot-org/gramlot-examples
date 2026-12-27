# Zaokrąglone krawędzie i okna podręczne

**Spróbuj tego:** Zmień promień zaokrąglenia, a następnie otwórz okno podręczne kalendarza lub wyboru. Porównaj krawędzie zagnieżdżonego kontenera iControle wewnątrz niego.

Zaokrąglone kąty mogą sprawić, że obszar roboczy będzie miększy, ale nigdy nie powinny przeszkadzać kalendarzu, liście wyboru ani pomocnej wiadomości o błędzie. Ten przykład pozwala spróbować tego wszystkiego razem.

Układ zewnętrzny i układ wewnątrz niego mają wspólne ustawienie promienia zaokrąglenia. Zobaczysz, jak oba reagują na jedną kontrolkę.

## Spróbuj

Przesuń **Promień zaokrąglenia** powoli od zera do 48. Przy wartości zero kąty są kwadratowe. Wraz ze wzrostem wartości obserwuj zarówno wewnętrzne granice, jak i zewnętrzny obrys. Strona zmienia istniejący układ, a nie wczytuje inną jego wersję.

Otwórz kalendarz spotkań, a następnie otwórz listę Dostawa. Spróbuj tego z dużym promieniem zaokrąglenia i wąskim edytorem. Okno podręczne musi pozostać użyteczne, nawet gdy pole znajduje się przy zaokrąglonym krawędzi.

Wprowadź imię z jedną literą. Wiadomość o błędzie pojawia się obok nieprawidłowego pola, zamiast przesuwać poniższe pola w dół. Możesz czytać formularz bez utraty miejsca.

Wreszcie zmień rozmiar regionu lub zamknij szufladę i otwórz ją ponownie. Twoje zmiany powinny tam być.

## Dlaczego jeden suwak zmienia oba układy

Oba kontenery odczytują tę samą wartość Data dla swojego atrybutu zaokrąglenia. To jest binding: zamiast przypisywać promień raz, mówisz kontenerowi, gdzie go odczytać. Gdy suwak zmienia tę wartość, oba kontenery się aktualizują.

Zaokrąglone tło i okno podręczne mają różne zadania. Tło pozostaje w kształcie panelu. Kalendarz i okno podręczne wyboru mogą pojawić się nad nim, więc zaokrąglona krawędź nie obcina wyborów.

## Twój następny eksperyment

Spróbuj motywów Blueprint i Pillow z Ustawień. Prezentacja się zmienia, ale układ i wprowadzone wartości pozostają takie same. Następnie odwiedź **Szuflady** aby eksplorować, jak panel może się wycofać bez wyrzucania twojej pracy.

**Przykładowe dane:** `03-rounded_data.tytx` dostarczają początkowy Bag w Pythonie i JavaScripcie. Wartości domyślne interfejsu inicjują stan interfejsu użytkownika; bindingu obsługują dalsze zmiany.

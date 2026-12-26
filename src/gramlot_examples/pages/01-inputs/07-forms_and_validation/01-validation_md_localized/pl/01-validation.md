# Wartości obowiązkowe i długość

**Spróbuj:** Wpisz nazwę o długości jednego znaku i opuść pole. Nieprawidłowy szkic pozostaje widoczny, podczas gdy zaakceptowana wartość poniżej nie zmienia się; popraw ją na dwa lub więcej znaków.

Spróbuj brakującej, krótkie lub długiej nazwy. Dowiesz się, jaka jest różnica między szkicem widocznym w polu a ostatnią zaakceptowaną wartością w Data.

**Zastosowania:** kolekcja wejściowa 0.3, wspólna walidacja, labelbox i wiązania Data. Brak usługi formularza/zapisu, callbacków lub zdalnych walidatorów.

<details>
<summary>Więcej szczegółów</summary>

```python
fields.textbox(value="^name", lbl="Name", validate_notnull=True,
               validate_len="2:8", validate_len_error="Use 2 to 8 characters.")
```

Typ `A`, a następnie opuść pole: wiadomość pojawia się, podczas gdy zaakceptowana nazwa pozostaje `Ada`. Spróbuj więcej niż osiem znaków: nic nie jest obcinane. Typ `Grace` i opuść pole: obydwa widoki Data są aktualizowane i wiadomość znika. Wyczyść pole: pojawia się wymagana wiadomość i Data pozostaje `Grace`.

Włącz **Waliduj podczas pisania** aby użyć `live=True`. Teraz te same reguły działają przy każdej edycji, po zakończeniu composycji IME. W przeciwnym razie pola tekstowe są walidowane podczas ich normalnego zdarzenia zmiany/rozmycia; wpisane edytory liczb/dat/godzin również potwierdzają naciśnięcie Enter.

`validate_notnull` odrzuca null i pusty ciąg. Zero i false to wartości. `validate_len="2:8"` akceptuje 2–8 znaków, `"2:"` ustawia tylko minimum, `":20"` tylko maksimum, i `"4"` wymaga dokładnej długości. Długość liczy jednostki łańcuchów JavaScript, jak w istniejącym PoC; nie jest licznikiem grafemów. Opcjonalny pusty tekst przechodzi regułę długości, jak pokazuje notatka. Nie dodano przycinania ani normalizacji.

Komunikaty o błędach można dostosować za pomocą `validate_notnull_error` i `validate_len_error`; są oznaczone jako łańcuchy lokalizowalne dla przyszłej usługi lokalizacji. Reguły i wiadomości mogą śledzić wskaźniki Data. Następna edycja używa bieżących reguł. Zmiana etykiety nie odrzuca nieprawidłowego szkicu; inna zewnętrzna wartość Data go zastępuje. Walidacja nie filtruje zapisów wykonywanych bezpośrednio przez logikę aplikacji.

Wspólna wiadomość również steruje ARIA i natywną niestandardową ważnością. Gramlot pozostaje właścicielem reguły; `maxlength` nie jest nakładana, ponieważ uniemożliwiłaby wprowadzenie i zbadanie nieprawidłowego szkicu. Wymagana ilość pokazuje, że wyczyszczenie wpisanego edytora jest odrzucane, podczas gdy zero jest akceptowane.

**Przykładowe dane:** `01-validation_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan interfejsu użytkownika; wiązania obsługują późniejsze edycje.

</details>

Nieprawidłowe pole utrzymuje blady czerwony kolor tła. Jego komunikat pojawia się bez przesuwania innych pól, a następnie znika po około dwóch sekundach (bez animacji w przypadku zmniejszonego ruchu). Aby ponownie przeczytać komunikat, ustaw fokus na polu lub najedź na nie kursorem; Escape go ukrywa. Błąd i ostatnia zaakceptowana wartość Data pozostają do momentu poprawienia.

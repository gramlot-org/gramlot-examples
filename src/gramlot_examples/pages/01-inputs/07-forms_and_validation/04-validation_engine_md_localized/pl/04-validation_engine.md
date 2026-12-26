# Reguły walidacji

**Spróbuj:** Spróbuj pustej nazwy, ilości 11 i błędnego e-maila. Porównaj szkice z Zaakceptowanymi Danymi, następnie ustaw ostrzeżenie e-mail na blokujące i spróbuj ponownie.

Labelled groupBox zawiera cztery sfokusowane bloki, każdy z własnym formularzem. Dzielą ten sam `profile` Data Bag. Spróbuj wartości wymaganych, długości, normalizacji, reguł warunkowych, ostrzeżeń i walidacji asynchronicznej. Ikona kopiowania grupy kopuje zaakceptowany `profile` Bag jako TYTX; jego menu oferuje także JSON. Nieprawidłowe szkice nie są kopiowane. Rozszerzalny panel zaakceptowanych Danych pokazuje, co faktycznie się zmieniło.

**Używa:** wspólnej walidacji wejściowej, warunków Source, nazwanej Logic i typowanego RPC. Endpoint działa również w serverless Worker. Brak bazy danych lub usługi zapisywania formularzy.

<details><summary>Więcej szczegółów</summary>

```python
group = main_content.groupBox(datapath="profile", copy=True, lbl="Profile")
fields = group.formlet(lbl_position="L")
fields.textbox(value="^.code", validate_case="upper", validate_regex="(?:^[A-Z]{2,6}$)")
fields.textbox(value="^.email", validate_email=True, validate_email_iswarning="^.strict:=!{}")
fields.textbox(value="^.nickname", validate_call="checkNickname")
fields.textbox(value="^.remote_name", validate_remote="check_name")
```

Wyczyść Name lub Appointment, aby przetestować wartości wymagane. Wpisz więcej niż 40 znaków w Notes. Delivery przyjmuje wybór z listy i nie może być puste. GroupBox deklaruje `datapath="profile"` raz; jego formularz dziedziczy to, a pola używają względnych `^.field` wskaźników. Formularz automatycznie wyrównuje lewe etykiety bez stałych szerokości etykiet.

Spróbuj `abc` w Code: zaakceptowana wartość staje się `ABC`. Wyczyść fallback: staje się Guest. Quantity odrzuca wartości spoza zakresu 0–10. Błędny e-mail jest akceptowany z ostrzeżeniem, chyba że włącznik blokujący jest włączony. Warunek długości odczytuje rozwiązany `validate_enabled` parametr jako `enabled`.

Lokalne callback rezerwuje `admin`. Endpoint rezerwuje `taken` i normalizuje zaakceptowane nazwy na wielkie litery. Zwraca wynik walidacji; nie zapisuje Danych. Gdy żądanie jest w toku, Data zachowuje swoją ostatnią wartość. Edycja ponownie, zmiana reguł lub usunięcie pola sprawia, że stara odpowiedź jest nieaktualna. Timeout i błędy transportu odrzucają kandydata.

`validate_onAccept` uruchamia się po zapisie Danych. `validate_onReject` widzi odrzuconego kandydata, podczas gdy Dane nadal zawierają swoją poprzednią wartość. Named Logic otrzymuje `(node, {value, result, validations, userChange, ...parameters})`; małe wbudowane warunki/ciała muszą pochodzić z aktywowanego Source. Pełna składnia jest udokumentowana w przewodniku komponentu rdzenia.

**Przykładowe dane:** `04-validation_engine_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScript. Domyślne interfejsy inicjują stan interfejsu; bindingi obsługują późniejsze edycje.

</details>

## Porównaj warianty

| Blok | Co zmienić | Co zaobserwować |
| --- | --- | --- |
| Wymagane i zakresy | Wyczyść Name lub Date; wprowadź ilość 11; wpisz długą notatkę | Wymagane, długość i limity wartości typowanych |
| Normalizacja | Wpisz `abc`; wyczyść fallback | `ABC` i `Guest` stają się wartościami zaakceptowanymi |
| Ostrzeżenia i warunki | Zmień oba przełączniki, a następnie spróbuj ponownie pola | Ten sam kandydat może ostrzegać lub nie powieść się zgodnie z Data |
| Callbacki i zdalne | Spróbuj `admin` i `taken`, a następnie ważne nazwy | Lokalne callbacki i oczekująca kontrola serwera |

`main` komponuje te bloki. Każda metoda pokazuje tylko tę rodzinę deklaracji;
`accepted_values` wyświetla ich współdzielone wyniki. To są walidacje pól poza sesją formularza; lekcja stanu Form pokazuje projekty należące do formularza, błędy i zapisywanie.

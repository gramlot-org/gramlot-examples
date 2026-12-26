# Wartości logiczne i wybory pojedyncze

**Spróbuj:** Przełącz pole wyboru, a następnie wybierz opcję przycisku radiowego. Wyświetlacz pokazuje wartość logiczną i wybrany kod przechowywany w Data.

Pola wyboru i przyciski radiowe kontrolują wartości logiczne. Dowiesz się, jak reprezentować wybory tak/nie i jak przyciski radiowe utrzymują jeden wybrany wybór.

**Użytkownik:** Source, Data, wskaźniki i natywne wiązanie. Bez wywołań punktu końcowego.

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Modeluj pola wyboru i grupę przycisków radiowych jako logiczne Data.

**Przed tą lekcją:** [b04 · Edycja natywna](01-native_editing.md).

## Przeczytaj stronę

Pole powiązane pola wyboru `value` jest logiczne. Każdy przycisk radiowy ma oddzielną ścieżkę logiczną; `group="plan"` uczynia je wzajemnie się wykluczającymi. Środowisko uruchomieniowe dostarcza nazwę grupy DOM.

```python
row.input(type="radio", group="plan", value=f"^.plan.{key}", id=key)
```

Tylko `.plan.plus` zaczyna się jako prawda. Basic i Team zaczynają się jako null; wybranie jednego zapisuje go jako prawda i zapisuje poprzednio wybraną ścieżkę jako fałsz.

Python buduje Source na serwerze; jego odpowiednik JavaScript buduje go na Node/Bun lub w samodzielnym Worker. Wiązania, akcje i jakakolwiek Logic są wykonywane w przeglądarce; ciągi Python zawierające JavaScript nie są wykonywane przez Python.

## Spróbuj i przewidź wynik

1. Newsletter jest zaznaczony, Faktura papierowa jest wyłączona i Plus jest wybrany.
2. Wybierz Team: Plus staje się fałszem, Team prawdą, Basic pozostaje puste.
3. Wybierz Basic: Basic staje się prawdą, Team fałszem, Plus pozostaje fałszem.

## Zmień to i sprawdź się

Dodaj `("pro", "Pro")` do `PLANS` i włącz `plan.pro` na liście wyświetlonych kluczy.

**Odpowiedź:** nowy przycisk radiowy dołącza do tej samej grupy. Po wybraniu staje się prawdą, a stary wybór staje się fałszem. Nie jest konieczna żadna ręczna pętla czyszcząca wszystkie ścieżki przycisków radiowych.

## Ograniczenia i następny krok

Powiązana wartość przycisku radiowego nie jest enum ciągów. Niewybrane ścieżki nie musiały być wszystkie zapisane jako fałsz. Użyj istniejącego `group` umowy zamiast ręcznego przypisywania współdzielonej nazwy natywnej.

Kontynuuj z [b06 · Styl i widoczność](../03-presentation/01-style_and_visibility.md). Instrukcja [wiązania danych](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) wyjaśnia pełną umowę.

**Przykładowe dane:** `02-checkbox_radio_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan UI; wiązania obsługują późniejsze edycje.

</details>

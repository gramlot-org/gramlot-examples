# Wyrażenia wiążące

**Spróbuj tego:** Zmień liczbę i porównaj jej szerokość CSS oraz sformatowany tekst. Prezentacja się zmienia; zapisana liczba zachowuje swój typ.

Zmień rozmiar paska, włącz pole i wyświetl kwotę. Te same wpisane dane napędzają wszystkie trzy: uczysz się, kiedy produkować tekst, a kiedy zachować wartość logiczną lub liczbę.

**Zastosowania:** Source, Data, wskaźniki atrybutów i program formatujący strony. Bez Web Components ani wywołań punktów końcowych. Wcześniejsze lekcje zachowują swój zakres wydania.

**Spróbuj:** wprowadź 80 w Width, a następnie wyczyść go. Włącz Draft, aby edytować Name. Zmień Amount i porównaj wyświetlony tekst z tytułem pokazanym przy najechaniu myszą.

<details>
<summary>Więcej szczegółów</summary>

## Jedna wartość, jeden szablon

Liczba staje się tekstem CSS z szablonem po wskaźniku:

```python
main_content.div(width="^.width:{}px")
```

Przeczytaj `.width`, a następnie zastąp `{}` w tekście po `:`. Liczba Data 38 staje się ciągiem CSS `38px`; Data nadal zawiera 38. Zwykły `${...}` tekst jest dosłowny: `width="${pixels}px"` ustawiłby dokładnie ten ciąg i nic by nie przeczytał. Aby użyć innego atrybutu tego samego węzła, napisz jego nazwę w polu po `:`, jako w [c16 · Projekcja atrybutów](../03-events/03-attribute_projection.md) pokazuje.

## Wyrażenie zachowuje typ wyniku

```python
state.textbox(lbl="Name", id="name-input", value="^.name", readonly="^.draft:=!{}")
```

Po `:=` następuje wyrażenie JavaScript. Jeśli Draft ma wartość false, `!{}` ma wartość true: Name jest tylko do odczytu. Gdy Draft ma wartość true, staje się edytowalne. `:!{}` zamiast tego utworzyłoby tekst, co nie jest zamierzonym wynikiem logicznym.

Zachowaj `value` jako zwykły wskaźnik: transformacje sufiksu nie są dozwolone na wartości widgetu. Nie definiują, jak przekonwertować edytowany tekst z powrotem na Data.

## Najpierw format, potem maska

W zawartości akapitu zwykłe atrybuty są najwyraźniejszym wyborem:

```python
main_content.p("^.amount", format="0.00", mask="Total: {} €")
```

`format` produkuje tekst liczbowy, używając ustawień regionalnych strony; `mask` opakowuje ten tekst. Ta strona deklaruje `locale = "it-IT"`, więc 1234,5 wyświetla się jako `Total: 1234,50 €`.

Dla atrybutu takiego jak tooltip, użyj tego samego formattera wewnątrz wyrażenia:

```python
main_content.p("Amount tooltip", title="^.amount:=_F({}, {pattern: '0.00', mask: '{} €'})")
```

Pierwszy `{}` przekazuje wpisaną kwotę. Cytowana `'{} €'` jest maską przekazywaną do `_F`; to nie jest inny symbol zastępczy wskaźnika. `_F` wywołuje program formatujący tej strony `gramlot.format` i nie tworzy funkcji globalnej.

## Puste wartości

Zwykły slot szablonu wymaga wartości niezerowej. Null lub pusty ciąg unika szablonu null; miejsce docelowe stosuje jego zwykłe zachowanie dla wartości null. `0` i `False` są poprawnymi wartościami. Użyj `{?}` aby jawnie zezwolić na pusty ciąg, na przykład `title="^.name:Customer: {?}"`. Nadal nie dopuszcza wartości null.

Wyrażenia odbierają wpisane wartości, w tym null. Samodzielny `mask` opakowuje sformatowany tekst; `gramlot.format(None)` zwraca pusty tekst bez stosowania maski.

**Ćwiczenie:** zmień wyłącznie `readonly="^.draft:=!{}"` na `readonly="^.draft"`. **Wynik:** pole wyboru ma teraz odwrotny efekt; powiązanie nazwy się nie zmienia.

**Przykładowe dane:** `06-pointer_transforms_data.tytx` dostarcza początkową zawartość Bag w Pythonie i JavaScript. Domyślne ustawienia interfejsu inicjują stan UI; powiązania obsługują późniejsze edycje.

</details>

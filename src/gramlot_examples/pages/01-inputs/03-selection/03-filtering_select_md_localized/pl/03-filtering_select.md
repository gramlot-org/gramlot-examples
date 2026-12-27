# Przeszukaj listę i wybierz wartość

**Spróbuj tego:** Wyszukaj podpis dostawy i wybierz go. Drugie pole następuje; wynik zawiera jego kod zamiast wyświetlanego podpisu.

Wyszukaj podpis, zapisz jego kod. Dwa pola udostępniają ten sam wybór i tę samą listę.

**Używa:** kolekcji danych wejściowych 0.3, wspólnego pola etykiet, powiązań Source i Data. Brak punktów końcowych ani silnika walidacji.

<details>
<summary>Więcej szczegółów</summary>

Wpisz `Exp`, a następnie naciśnij Enter lub kliknij **Express**. Magazyny danych `express`, podczas gdy oba pola wyświetlają **Express**. Przycisk strzałki otwiera wszystkie opcje; użyj strzałek w górę/dół, aby się poruszać, i Enter, aby wybrać. Escape przywraca zapisany podpis. Wyczyszczenie i opuszczenie pola zapisuje null. Nieznany podpis pozostaje jako nieprawidłowy szkic i nie zastępuje Data.

`values="^choices"` odczytuje `code:Caption` pary oddzielone przecinkami z Data. Aktualizacja tej wartości odświeża opcje. `filteringSelect` jest komponentem; zwykły `select` pozostaje natywnym elementem HTML.

```python
fields.filteringSelect(value="^choice", values="^choices", lbl="Delivery")
```

Włącz tryb tylko do odczytu bez zamiany danych wejściowych; warianty układu etykiet znajdują się w Ustawieniach (⚙) w stopce galerii. Oba pola używają tej samej `lbl_` i `box_` umowy co wcześniejsze kontrolki, z kompaktowymi kartami i ograniczoną szerokością pola.

**Przykładowe dane:** `03-filtering_select_data.tytx` dostarczają początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan interfejsu; powiązania obsługują kolejne edycje.

</details>

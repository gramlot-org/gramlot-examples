<a id="ge-db-grid-03"></a>
# Siatka na podstawie zapytania bazy danych

> **Co się nauczysz** — Umieść wynik zapytania serwera w Data i wyświetl go w siatce: `dataRpc` → `.selection` → siatka powiązana z `.selection.rows`.

Strona czyta `invc.invoice_row` z kopii tylko do odczytu `test_invoice_pg_xl`
(60179 faktur, 410429 wierszy faktur) poprzez istniejący model Asqueel.

## Trzy kroki

1. **`dataRpc`** wywołuje punkt końcowy `load_rows` gdy strona się uruchamia, gdy
   **Maks. wierszy** zmieni się (`limit="^.limit"`) i gdy **Przeładuj** uruchamia się `.reload`.
   Punkt końcowy uruchamia jedno zapytanie i zwraca Bag: `rows`, `count` i `requested`.
2. **`.selection`** odbiera ten Bag (`result_path=".selection"`). Pasek stanu
   wiąże się z `.selection.requested` i `.selection.count`.
3. **Siatka** to `frameGrid` z `storepath=".selection.rows"`. Każdy rekord to
   jeden wiersz, którego pola są atrybutami węzła (`rowMode="attributes"`).

Kolumny pochodzą z relacji wiersza faktury: nazwa klienta i stan następują po
`@invoice_id.@customer_id`, numer i data faktury następują po `@invoice_id`, kod produktu i opis następują po `@product_id`. Ilość, cena jednostkowa i całkowita to przechowywane wartości wiersza faktury.

## Dane rezydentne

Wszystkie zwrócone wiersze pozostają w przeglądarce. Przewijanie renderuje tylko widoczny fragment; wyszukiwanie i wielokolumnowe sortowanie działają na każdym załadowanym wierszu bez nowego zapytania. Wybierz od 100 do 100000 wierszy (domyślnie 1000), aby zobaczyć, jak zmienia się rozmiar wyboru podczas ładowania i wyszukiwania. Nieudane przeładowanie raportuje błąd i utrzymuje ostatni wybór.

## Przeczytaj kod

W **Kod**, wybierz język i postępuj zgodnie z tymi samymi trzema elementami. Siatka wiąże się z wierszami, jej dolny pasek narzędzi pokazuje załadowaną liczbę, a punkt końcowy czyta żądaną liczbę rekordów. Zapytanie podąża za relacjami klienta i produktu na serwerze. Sortowanie i wyszukiwanie działają na wierszach już załadowanych.

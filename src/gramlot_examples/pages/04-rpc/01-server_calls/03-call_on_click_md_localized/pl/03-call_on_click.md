# Wywołaj serwer z przycisku

**Spróbuj tego:** Zarezerwuj niedostępny element, następnie spróbuj chronionego działania. Komunikaty o błędach rozróżniają błąd aplikacji od braku uwierzytelnienia.

Przyciski wywołują punkty końcowe i wyświetlają błędy. Nauczysz się, jak awaria aplikacji różni się od odrzuconego żądania; obie zachowują poprzedni wynik. Poniższy **0.2.15** rozdział porównuje chronione Source z jedynie ukrytą zawartością. Ta galeria demonstruje anonimową odmowę; przewodnik Kajenn obejmuje dostęp uwierzytelniony.

**Używa:** Wyzwolone przyciskiem `dataRpc` i autoryzacja punktu końcowego (0.2.14); autoryzacja Source w części poniżej (0.2.15).

<details>
<summary>Więcej szczegółów</summary>

**Cel:** Porównaj awarię aplikacji i domyślną autoryzację typu deny-all na tym samym wzorcu przycisku.

**Przed tą lekcją:** [c06 · Kontroler przycisku](../../03-controllers/02-actions/01-button_controller.md), [c09 · Punkt końcowy](01-endpoint.md), [c10 · Wywołaj przy zmianie](02-call_on_change.md).

## Przeczytaj stronę

Zagnieżdżony `dataRpc` jest mechanizmem klikania przycisku. Reserve celowo podnosi; Cancel jest chroniony przez `auth="admin"`. `_onError` zapisuje kod błędu/wiadomość do Data. Nieudane wywołanie nie zastępuje `.reserved`.

```python
reserve.dataRpc("reserve", result_path=".reserved", item="=.item", _onError=SHOW_ERROR)
```

`error.remoteName` jest nazwą klasy wyjątku podniesionego przez serwer: `OutOfStock` w obu bliźniaków. Strona pokazuje `error.code` i `error.message`.

Python tworzy Source na serwerze; jego odpowiednik JavaScript tworzy go na Node/Bun lub w samodzielnym Worker. Metody Endpoint/fragment wykonują się tam również; bindings i dowolna Logic wykonują się w przeglądarce. Worker nie jest serwerem prywatnym.

## Spróbuj i przewidź wynik

1. Zarezerwuj Lamp: oczekuj `application_error: Lamp is out of stock`; Reserved pozostaje puste.
2. Anuluj w zwykłej anonimowej galerii: oczekuj `not_authenticated`; Reserved pozostaje puste i chroniona metoda się nie uruchamia.

## Zmień to i sprawdź się

Dodaj `stock.reserved` z wartością `"unchanged"` do `03-call_on_click_data.tytx` i powtórz obie awarie.

**Odpowiedź:** istniejąca wartość pozostaje niezmieniona; nieudane wywołanie nie jest pomyślnym wynikiem null/false. Zamiast tego zmienia się wyświetlanie błędu.

## Ten sam przykład na różnych etapach

c06 zagnieżdżył lokalny kontroler w przycisku. Ten etap 0.2.14 zagnieżdża `dataRpc` zamiast tego: dispatch i instalacja wyników/błędów należą do dostawcy. Nie piszesz lokalnego kontrolera tylko po to, aby skonstruować żądanie HTTP.

Na koniec etapu punktu końcowego 0.2.14 wróć do [c08 · Historia end-to-end](../../03-controllers/04-complete_examples/01-end_to_end.md) aby uzyskać jego osobno oznaczone rozszerzenie quote/result/error przed kontynuowaniem poniżej.

## Późniejszy etap: Autoryzacja Source (0.2.15)

Utrzymaj próbę punktu końcowego 0.2.14 powyżej. Dodana sekcja demonstruje późniejszą możliwość na tej samej stronie: `auth="admin"` usuwa chroniony akapit ze zwróconego Source, gdy środowisko nie ma autoryzowanej tożsamości. Ukryty akapit pozostaje w Source i DOM z `hidden=True`.

Na wspólnym FileServer sprawdź główną odpowiedź Source i DOM. Nie oczekuj `protected-source` węzła i bez „znacznika Source-auth“; oczekuj `hidden-source` aby istniał mimo bycia niewidocznym. Ćwiczenie: w edytowalnej kopii usuń tylko `auth` atrybut chronionego akapitu. **Odpowiedź:** jest teraz dostarczany i widoczny. Przywróć regułę po próbie. Ukrycie węzła nie chroni jego zawartości.

Uwierzytelnienie allow/deny i kolejne żądanie anonimowe należą do [przewodnika uwierzytelniania Kajenn](https://gramlot-py-server.readthedocs.io/en/latest/505-kajenn.html#gp-505-030), używającego istniejącej integracji tożsamości witryny. Przewodnik sprawdza żądania anonimowe, odrzucone, dozwolone i anonimowe ponownie; wspólna galeria nie implementuje systemu logowania.

## Ograniczenia i następny krok

Adapter świadomy tożsamości może produkować różne wyniki auth zgodnie ze znacznikami użytkownika. Ta strona demonstruje domyślną odmowę, nie logowanie ani macierz uwierzytelnienia allow/deny. Osobno oznaczona sekcja 0.2.15 demonstruje pominięcie Source; przyciski punktu końcowego pozostają na wcześniejszym kroku 0.2.14. Bez `_onError`błędy trafiają do konsoli.

Kontynuuj z [c12 · Remote](../02-remote_data/01-remote.md). Zobacz też [przewodnik połączeń serwera](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) wyjaśnia pełną umowę.

**Przykładowe dane:** `03-call_on_click_data.tytx` dostarcza początkowy Bag w Pythonie i JavaScripcie. Domyślne interfejsu inicjują stan interfejsu użytkownika; wiązania obsługują później edycje.

</details>

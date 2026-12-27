# Wymiana wiadomości między ramkami

**Spróbuj:** Wyślij wiadomość do elementu podrzędnego, a następnie odpowiedz z niego. Porównaj dwa dzienniki, aby sprawdzić, która ramka otrzymała każdą wiadomość.

Wyślij wiadomość do osadzonej strony, a następnie odpowiedz z tej strony. Przykład ponownie wykorzystuje odbiornik page-topic z **Publikowanie i subskrypcja** i dodaje miejsce docelowe do `publish`.

**Wykorzystuje:** Source, Data, nazwaną Logic, autorskie odniesienia iframe i bezpośrednią relację parent/child `postMessage`. Brak wywołań punktów końcowych ani komunikacji z serwerem.

**Spróbuj:** edytuj zewnętrzną wiadomość i naciśnij Wyślij do elementu podrzędnego po włączeniu przycisku. Obie strefy zmieniają się: publikacja jest najpierw lokalna, następnie dociera do wybranego elementu podrzędnego. Edytuj wiadomość elementu podrzędnego i naciśnij jego Odpowiedź do rodzica. Element podrzędny publikuje się lokalnie najpierw, a rodzic otrzymuje odpowiedź.

<details>
<summary>Więcej szczegółów</summary>

Iframe `src` jest powiązany z `^.frame_url` i jego rozmiar pochodzi z klasy `frame-preview` stylesheet lekcji. Kontroler setup zapisuje `.frame_url` z tą samą stroną i `#child` hash, aby strona otworzyła się wewnątrz iframe. Iframe ustawia `src_wrapper="data"` aby załadować przykładowe dane bez powtarzania nagłówka galerii i zakładek. Na tej stronie podrzędnej kontroler ukrywa sekcję rodzica i nie zapisuje adresu URL, więc zagnieżdżenie zatrzymuje się po jednym elemencie podrzędnym. Hash adresu URL to tylko selektor trybu tego przykładu; nie jest to adres obsługi wiadomości.

Zarówno Python, jak i JavaScript przekazują iframe Source jako `target`. Logic wykorzystuje `{topic: 'message', iframe: target}`. Element podrzędny wykorzystuje `{topic: 'message', parent: true}`. Wszystkie wywołania między ramkami używają postMessage, w tym strony z tym samym źródłem; każda odbierająca strona aktywuje zwykły subscribe_message kontroler.

Wyślij do elementu podrzędnego jest początkowo wyłączone. Gdy element podrzędny jest gotów do odbierania wiadomości, program obsługi iframe `onStarted` ustawia `.childReady` na true i powiązanie włącza przycisk. Jeśli połączenie zostanie przerwane, nadawca wyświetla błąd dostarczenia. Nie ma automatycznej kolejki ani transmisji. Obiekty Source/DOM pozostają lokalne: odniesienie iframe wybiera lokalne miejsce docelowe, podczas gdy tylko dane wiadomości przecinają połączenie. Przeładowanie elementu podrzędnego nawiązuje nowe połączenie.

**Ćwiczenie:** dodaj kolejny należący do ciebie element podrzędny i wyślij tylko do jego odniesienia. **Odpowiedź:** dostawa lokalna nadal ma miejsce, ale tylko wybrany element podrzędny otrzymuje kopię zdalną. W tej wersji nie ma rekurencyjnej transmisji.

**Przykładowe dane:** `05-frame_messages_data.tytx` dostarcza początkową Bag w Python i JavaScript. Wartości domyślne interfejsu inicjalizują stan UI; powiązania obsługują późniejsze edycje.

</details>

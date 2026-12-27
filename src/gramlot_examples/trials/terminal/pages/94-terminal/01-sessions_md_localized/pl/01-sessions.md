# Echo i lokalna powłoka

Górny terminal jest połączony z `echo` sesją. Wpisz: każdy klawisz idzie do serwera i wraca. **Enter** rozpoczyna nowy wiersz. Pasek nad nim pokazuje wartości, które komponenta zapisuje do Data: `connected`, `columns` i `rows`. Zmień rozmiar okna i kolumny się zmienią.

Na serwerze deweloperskim (`GRAMLOT_DEV` ustawienie) drugi terminal otwiera `shell`
sesję: lokalną powłokę na pseudo-terminalu. Spróbuj `ls`, `top` lub `vim`, strzałki,
**Tab** i **Ctrl-C**. Rozmiar terminala dociera do powłoki, więc `top` przerysowuje się w nowym rozmiarze.

Strona deklaruje `terminal(session='echo')`. PageStore deklaruje sesję z `@terminal` dekoratorem: metodą asynchroniczną, która otrzymuje sesję i używa `read`, `write` i `resized`. Bajty podróżują na osobnym WebSocketcie,
`/gramlot/terminal`, nie przez Data. `write` czeka, podczas gdy ekran ma 1 MB nie zapisane, aby powłoka nie była czytana szybciej niż przeglądarka może rysować.

Powłoka działa z uprawnieniami procesu serwera. Nigdy nie jest oferowana na serwerze bez `GRAMLOT_DEV`. Odpowiada tylko na połączenie z tej maszyny (`session.client` to adres zwrotny), ponieważ program na innej maszynie może wysłać dowolny `Host` nagłówek. Odpowiada też tylko na stronę otwartą w `localhost` lub
`127.0.0.1` (`session.host`): sprawdzenie pochodzenia socketu porównuje `Origin` z
`Host`, co strona DNS rebinding w lokalnej przeglądarce może uczynić równym.

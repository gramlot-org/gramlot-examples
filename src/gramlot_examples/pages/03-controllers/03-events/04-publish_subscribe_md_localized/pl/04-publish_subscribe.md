# Publikuj i subskrybuj wiadomości

**Spróbuj tego:** Uruchom bezpośredni kontroler, następnie Publikuj. Oba osiągają to samo podsumowanie; niezależni odbiorcy pokazują, gdzie każda wiadomość została dostarczona.

Ponownie odwiedź **Kontroler przycisku**: jeden przycisk wywołuje kontroler bezpośrednio, inny publikuje wiadomość do tego samego zachowania. Następnie zwróć się do dwóch niezależnych odbiorców bez wyszukiwania ich identyfikatorów i zbierz wiadomość w oknie dialogowym.

**Użycia:** Source, Data, nazwana Logic, subskrypcje page/self, autoryzowane odwołania i natywne `ask`. Brak wywołań punktu końcowego. Wcześniejsze lekcje pozostają na etapie 0.2.0.

**Spróbuj:** edytuj Message, naciśnij Direct controller, następnie Publish. Podsumowanie jest takie samo, z wyjątkiem przyczyny wyzwolenia. Wyślij w lewo: zmienia się tylko lewy odbiornik. Ask, następnie publish pozwala edytować wiadomość wychodzącą; Cancel pozostawia podsumowanie bez zmian.

<details>
<summary>Więcej szczegółów</summary>

Bezpośredni kontroler zachowuje mechanizm kliknięcia c06. Kontroler publikacji zna temat `saved`; `subscribe_saved=True` łączy odbiornik. Wydawca nie potrzebuje ścieżki wyzwalacza Data, aby aktywować ten odbiornik. Powtórzenie tej samej wiadomości nadal ją dostarcza.

Każdy odbiornik deklaruje `selfsubscribe_refresh=True`. Python przekazuje ten kontroler jako `target`; Gramlot rozwiązuje autoryzowane odwołanie w przeglądarce. `target.publish('refresh', {text})` odnosi się tylko do tego węzła. Strona JavaScript dokonuje tej samej deklaracji, a oba używają wspólnej klasy Logic.

`_ask` dodaje natywną kolekcję pól do istniejącego kontrolera. Uruchamia kontroler raz po potwierdzeniu i nigdy po anulowaniu. Ten przykład używa nazwanych metod wszędzie; nie potrzebuje wbudowanej oceny JavaScript. Aby uzyskać warunkowe potwierdzenie, użyj ciągu `_ask` z `_ask_if`; te wbudowane warunki wymagają odpowiedniej polityki CSP.

**Ćwiczenie:** subskrybuj drugi kontroler do `saved`, pisząc inną ścieżkę Data. Przewiduj, czy oba uruchomią się po naciśnięciu Publish. **Odpowiedź:** oba uruchamiają się w kolejności rejestracji; każdy powinien zapisać swój własny wynik. Subskrypcja self nie subskrybuje też zwykłego tematu strony.

**Przykładowe dane:** `04-publish_subscribe_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Domyślne interfejsy inicjują stan interfejsu; bindingi obsługują późniejsze edycje.

</details>

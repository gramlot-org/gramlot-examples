# Jeden Stack, trzy formanty

Wpisz notatkę. Wybierz **Przegląd** na pasku wewnątrz **Notatki**. Ten pasek znika wraz ze stroną. Górny i dolny pasek nadal pokazują **Przegląd** jako wybrane. Wybierz **Strona główna** aby powrócić do tej samej notatki.

Otwórz **Szkic** z dolnego paska. Kliknij jego krzyżyk, anuluj raz, a następnie potwierdź. Wszystkie trzy paski tracą przycisk Szkic. Strona główna i nazwa bieżącej strony pozostają na miejscu, ponieważ znajdują się w osobnych gniazdach.

## Który widget powinienem użyć?

| Co chcesz | Co użyć |
| --- | --- |
| Rząd kart przyłączonych do paneli | `tabContainer` |
| Suwak lub Data wybiera widoczną stronę | `stackContainer`, jak w lekcji suwaków |
| Przyciski stron między stałymi działaniami paska narzędzi | `stackButtons` na pasku narzędzi ramki |
| Nawigacja wewnątrz jednej strony | `parentStackButtons` znajduje najbliższy otaczający Stack |
| Druga formant poza ramką | Przekaż węzeł Source Stack do samodzielnego `stackButtons` |

## Śledź wybór

Górne menu brzmi `home,|,stackButtons,*,current`. Ramka dostarcza centralny Stack. Strona dostarcza przycisk Strona główna i etykietę bieżącej strony. Separator i elastyczna przestrzeń należą do menu.

Tylko Stack wiąże się z `selectedPage` do `^.page`. Przyciski następują po tytułowych panelach w kolejności. **Strona główna** zapisuje nazwę strony `notes` na tej samej ścieżce Data. Zamknięcie Szkicu usuwa jego panel. Załaduj ponownie, aby przywrócić początkowy przykład.

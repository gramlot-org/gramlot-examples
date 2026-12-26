# Nazwane sloty dla listy pakowania

Wybierz **Nowy wiersz** i **Pudełko piór**. Pojawia się nowy wiersz z ilością 12. Wybierz go, aby spróbować **Duplikuj** lub **Usuń**. Użyj **Filtruj wiersze** aby znaleźć Notatniki, a następnie wyczyść filtr.

Kliknij dwukrotnie **nazwę produktu** aby otworzyć jego formularz. Użyj strzałek, aby odwiedzić inny wiersz. Wyczyść Produkt i opuść pole. Kliknij czerwone światło statusu, aby zobaczyć, które pole wymaga uwagi. Wpisz produkt i zapisz. Siatka pokazuje zmianę do czasu ponownego załadowania lekcji.

## Gdzie każde polecenie się udaje?

| Właściciel | Nazwy na pasku narzędzi | Wynik |
| --- | --- | --- |
| Strona | `heading,*,languageSelector` | `heading_text` dostarcza tekst do własnej lekcji `slot_heading`. Standardowy selektor oferuje skonfigurowane języki. |
| Siatka | `addrow,duprow,delrow,\|,*,searchOn` | Menu predefiniowane, polecenia wyboru i filtr działają na liście pakowania. Ilość obsługuje również edycję w linii. |
| Powiązany formularz | `navigation,*,semaphore,\|,formcommands,locker` | Poruszaj się po kolekcji, sprawdzaj weryfikację, edytuj bieżący rekord lub go zablokuj. |

Konstruktor rozszerza nazwy slotów podczas budowania strony. Pionowa kreska oddziela grupy, a gwiazdka zajmuje wolne miejsce. Siatka i formularz dostarczają cele poleceń.

`navigation` rozszerza się na pierwszy, poprzedni, następny i ostatni. `formcommands` rozszerza się na usuń, dodaj, przywróć i zapisz. Magazyn pamięci używa `identifier="nodelabel"` więc dwa wiersze mogą mieć tę samą nazwę produktu i nadal otwierać osobne rekordy.

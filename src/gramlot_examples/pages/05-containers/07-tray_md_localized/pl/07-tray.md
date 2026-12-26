# Obszar roboczy na tacy

Ułóż mały obszar roboczy bez przebudowywania jego zawartości. Cztery karty zawierają zwykłe widgety: układ z obramowaniem i zakładkami, dwa suwaki, listę kontrolną i edytor notatek. Każda funkcja pomocnicza buduje jedną kartę; pętla komponuje obszar roboczy.

## Spróbuj

1. Edytuj notatkę i pole Właściciel. Przeciągnij kartę za jej ciemny tytuł, następnie zmień jej rozmiar za pomocą uchwytu w prawym dolnym rogu. Twoje edycje i aktywne karty pozostają na miejscu.
2. Wybierz kartę, a następnie Shift+kliknij inną. Obramowanie pokazuje zaznaczenie. Przeciągnij wybrany tytuł, aby przesunąć obie karty razem, zachowując ich odległość. Alternatywnie przeciągnij z pustej przestrzeni tacy, aby otoczyć kilka kart. Shift dodaje do zaznaczenia; Escape anuluje prostokąt.
3. Zbliż dwie karty do siebie: na tej samej warstwie zatrzymują się w kontakcie. Otwórz ikonę warstw w prawym górnym rogu i wybierz inną warstwę liczby całkowitej (−10 do +10). Karty na różnych warstwach mogą się nakładać; większe liczby pojawiają się powyżej. Zmiana warstwy, która spowodowałaby nakładanie się, jest odrzucona.
4. Obracaj z uchwytu w lewym górnym rogu; zmień powiększenie za pomocą innej ikony w prawym górnym rogu. Kontakt wykorzystuje każdy przekształcony prostokąt zewnętrzny, wyłączając cienie i zaokrąglone rogi. Pola pozostają interaktywne.
5. Ustaw **Grid px** i **Shift °** na pasku narzędzi. Przytrzymaj Shift podczas przesuwania, zmieniania rozmiaru lub obracania, aby przyciągnąć; zwolnij go, aby uzyskać swobodny ruch. **Siatka** pokazuje tylko siatkę. Krok równy zero wyłącza przyciąganie.
6. Wybierz **Zapisz układ**, ułóż karty i wybierz **Przywróć**. Pozycja, rozmiar, warstwa, obrót, powiększenie, zaznaczenie i ustawienia paska narzędzi powracają do migawki. Zawartość kart nie jest wycofywana.
7. **Zablokuj układ** ukrywa uchwyty i wyłącza ułożenie, podczas gdy pola, karty i przyciski pozostają użyteczne.

Obszar roboczy celowo pozostaje szeroki na wąskich ekranach: przewiń, aby osiągnąć wszystkie karty, zamiast kompresować ich kontrolki w nieczytelne kolumny.

## Co i gdzie się należy

Zewnętrzny `framePane` zapewnia górny region dla zwykłego `menu(presentation="bar")` paska narzędzi i środek dla `trayPane`. Taca zarządza ułożeniem; pasek narzędzi wykorzystuje wiązania do jego ustawień. Każde bezpośrednie dziecko ma stabilne `node_label` i `lbl`. Członkostwo zapewnia chrome'a karty i uchwyty ułożenia.

`storepath="layout"` wskazuje na Worka Danych. Każde dziecko wykorzystuje swoje `node_label` jako klucz wiersza:

| Ścieżka | Znaczenie |
| --- | --- |
| `layout.workspace.left`, `.top` | Pozycja we współrzędnych tacy |
| `layout.workspace.width`, `.height` | Rozmiar karty bez skalowania |
| `layout.workspace.layer` | Warstwa układania i kolizji |
| `layout.workspace.rotation` | Kąt w stopniach |
| `layout.workspace.scale` | Współczynnik powiększenia; 1 oznacza 100% |
| `layout.workspace.selected` | Stan wyboru |

Rodzeństwo `07-tray_data.tytx` dostarcza początkowe ułożenie jako Bag. Zawartość karty ma własne ścieżki danych (`project`, `mixer`, `checklist`, `memo`). Zmiana geometrii aktualizuje prezentację DOM tych samych widżetów; nie zastępuje ich Source i nie odtwarza ich.

## Zapisywanie to operacja Data

Przykład kopiuje `layout` i `ui` z `deepcopy()` do oddzielnych ścieżek migawki. Przywrócenie kopiuje je z powrotem. To demonstruje rundy układ **wewnątrz bieżącej strony**: przeładowanie strony odrzuca migawkę. Aplikacja może serializować ten Bag jako TYTX i przechowywać go przez swój własny interfejs API serwera. Przykład nie zapisuje dyskretnie do magazynu przeglądarki ani dysku.

Użyj karty Kod, aby porównać wersje Python i JavaScript. Pomocnicy są zwykłymi funkcjami: ponownie użyj jednej w innej ścieżce danych, aby nadać jej niezależne dane.

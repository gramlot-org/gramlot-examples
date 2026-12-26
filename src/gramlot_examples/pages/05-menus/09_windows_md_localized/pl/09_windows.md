# Polecenia okna

`dialog` i `floatingPane` pochodzą z kolekcji układu. `html_dialog` zawsze oznacza natywny HTML i pozostaje dostępne dla niskopoziomowych zastosowań框架.

```python
window = root.dialog(title="Editor", open="^editor.open",
                     movable=True, resizable=True, collapsible=True,
                     maximizable=True, maximized="^editor.maximized",
                     beforeClose="beforeClose", width="440px", height="360px")
frame = window.frame
frame.top.menu(presentation="bar").menuline("documenti:save")
frame.center.contentPane(frameTarget=True, selfsubscribe_save="save")
frame.bottom.menu(presentation="bar").menuline(caption="Close", action="closeWindow")
```

Ramka jest dzieckiem Source z takimi samymi pięcioma pomocnikami regionów jak autonomiczny framePane. Kontrolki tytułu okna to oddzielne elementy interfejsu. Stan otwarty/zwinięty i geometria mogą wiązać się z danymi; ukończone przeciągnięcie/zmiana rozmiaru zapisuje geometrię raz. Zwykłe `^` wiązania zapisują z powrotem; wiązania dosłowne i tylko do odczytu zachowują standardowe reguły komponentu.

Dialog blokuje interakcję dokumentu, nawet gdy zwinięty. Pływające nie jest modalne. Ruch/zmiana rozmiaru/zwinięcie okna dialogowego domyślnie wyłączone; pływające domyślnie włączone. Oba zaczynają się zamknięte i umożliwiają zamknięcie. Zwinięcie zachowuje ramkę i przywraca jej rozwinięte wymiary. Zamknięcie zachowuje zamontowaną zawartość i szkice; usunięcie Source likwiduje okno.

`beforeClose` jest nazwana metodą Logic wywoływaną ze źródłem okna i `{reason}`. Zwraca bool lub Promise<bool>; false blokuje. X, Escape i Source
`requestClose(reason)` używają tego warunku. Jawne ustawienie powiązanego otwartego na false omija to. Usunięcie Source to czyszczenie. Nieprawidłowe wyniki/błędy utrzymują okno otwarte z diagnostyką. Zduplikowane oczekujące żądania zamknięcia są łączone, a przestarzałe ukończenie po zamknięciu/likwidacji jest ignorowane. Escape i X respektują closable.

Wypróbuj ruch klawiatury/zmianę rozmiaru używając tytułu/uchwytu i strzałek, przywrócenie fokusu, routing Save do każdej ramki, blokowanie zamknięcia, wiele okien i edycję w tle. Natywna modalność jest lokalna dla swojego dokumentu; nie blokuje zawartego iframe. Maksymalizacja jest opcjonalna w obydwu komponentach (`maximizable=True`); `maximized` domyślnie false i obsługuje wiązanie dwukierunkowe. □ wypełnia okienko podglądu dokumentu, ❐ przywraca normalną geometrię (zaciskaną jeśli okienko powiększenia zmniejszyło się). Maksymalizacja wznawia ruch i zmianę rozmiaru bez zmiany ich autorskich ustawień. Zwinięcie jest niezależne: zwinięte okno maksymalizowane rozszerza się z powrotem do rozmiaru okienka podglądu. Dialog pozostaje w tej samej sesji modalnej w tych przejściach; pływające pozostaje niemodalne. Zamknięcie/ponowne otwarcie zachowuje stan i zawartość. Wiązania geometryczne nadal opisują normalny prostokąt, a nie zmaksymalizowane okienko podglądu. Wyłączenie maksymalizacji przywraca normalny rozmiar. Trwała geometria między przeładowaniami i stabilna dojrzałość pozostają poza tym badaniem.

## Przeczytaj skład

Oba okna wzywają `contents` aby zbudować ich ramkę. Otwórz każdą i spróbuj kontrolek tła: modalność to celowa różnica. Następnie przesuń, zmień rozmiar, zwiń i zmaksymalizuj; zamknięcie i ponowne otwarcie muszą zachować dane strony.

## Etykiety pól

`lbl` deklaruje widoczną etykietę i kojarzy ją z wejściem poprzez współdzieloną labelbox. Oddzielna etykieta HTML lub powtórzona nazwa ARIA nie jest potrzebna.

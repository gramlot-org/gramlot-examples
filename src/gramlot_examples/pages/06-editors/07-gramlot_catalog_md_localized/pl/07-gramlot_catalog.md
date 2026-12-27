# Eksploruj komponenty za pomocą gramlotCatalog

Naciśnij ikonę palety, aby otworzyć katalog. Przesuń okno za jego pasek tytułu lub zmień jego rozmiar z rogu. Zamknij je i naciśnij paletę ponownie, aby je ponownie otworzyć.

W **Gramlot**, zmień **Variant** z **Default** na **primary**. Przycisk zmienia się i fragment Pythona otrzymuje `variant="primary"`. Wybierz ponownie **Default** aby usunąć ten argument.

Wyszukaj `horizontalSlider` i wybierz go. Katalog buduje podgląd na żywo dla komponentów z niezależną próbką. W przypadku innych wpisów użyj deklaracji, aby zobaczyć, które parametry są potrzebne komponentowi.

Wybierz widget, aby sprawdzić jego **zmienne CSS** i ich wartości w bieżącym motywie.

W **Ikony**, otwórz **base → formatting** aby porównać rysunki Regular i Fill dla `align-left`lub wyszukaj ikonę po nazwie. Użyj **Rozmiar ikony (px)** na pasku narzędzi, aby zmienić rozmiar obu podglądów. Szuflada **Opcje** pozwala dostosować gliph i jego pole dla Normal, Hover, Selected i Checked. Administrator witryny może zapisać opcjonalny wybór ikony dla witryny i ustawienie stylu dla bieżącego motywu.

## Wybierz komponent początkowy

Przycisk ustawia `.open` na true. Okno pływające wiąże się z tą wartością i ją czyści po zamknięciu okna. Jego środek zawiera katalog z `datapath=".catalog"`. Pojedynczy `dataSetter` w tym węźle Source ustawia `.components.selectedPath` na `buttons.button` gdy przykład się otwiera.

Ustaw `.selectedPage` na `icons` aby otworzyć siatkę ikon lub `gramlot` aby powrócić do drzewa widgetów. Użyj `html` i `svg` dla ich drzew elementów.

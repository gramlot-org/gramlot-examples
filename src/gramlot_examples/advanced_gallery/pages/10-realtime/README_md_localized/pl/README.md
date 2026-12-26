# Monitor systemu

Monitor systemu to **Czas rzeczywisty** rodzina galerii Advanced:
`advanced_gallery/pages/10-realtime`. Jest to lekcja programistyczna. Wymaga połączonych checkoutów programistycznych Gramlot, gramlot-examples i gramlot-py-server z kolekcją wykresów. Z checkoutu serwera Python:

```sh
python -m pip install -e '.[system-monitor]'
python -m gramlot_py_server.gallery.base.system_monitor --gallery --port 8905
```

W galerii otwórz **Monitor systemu**. Karty pokazują działający pulpit nawigacyjny, przewodnie wyjaśnienie i jego źródło Python.
**Falowe sinusoidy strumieniowe** i **Analiza mikrofonu** znajdują się w galerii Base (`pages/10-realtime`): wymagają tylko przeglądarki. Ten opcjonalny host wiąże się tylko z localhost. Przeczytaj [lekcję](system_analysis.md). Następnie `Page.main()` dla kompozycji. Ten sam moduł strony zawiera `PageStore`. który jest właścicielem granicy kontroli/metryk, i `PsutilHandler`zwracający Bag dla kontrolera do zastosowania do Data. Stała lista kołowa odwiedza jeden handler na takt, czytając tylko gdy jest uruchomiona i powiązany panel jest otwarty.

Dla pulpitu nawigacyjnego autonomicznego:

```sh
python -m gramlot_py_server.gallery.base.system_monitor --port 8904
```

- `/`: panele ruchome z paskami na rdzeń, pączkami RAM/Swap, siatką procesów,
  historią, aktywnością/pojemnością dysku i interfejsami. **Dodaj panel → Pamięć procesu**
  pokazuje poziome paski RSS (10, 20, 50 lub wszystkie procesy). Siatka procesów pozostaje
  kompletna; siatki oferują wyszukiwanie udostępniane i filtry kolumn. Strona używa standardowego paska narzędzi menu z ikonami SVG Play/Stop. Przykład posiada małą interwał asyncio; puls Data aktywuje zwykły kontroler PageStore. Żaden interfejs timera nie jest dodawany do rdzenia lub serwera. Każda strona posiada własną historię i punkty odniesienia CPU. Nieznane pierwsze stawki pozostają brakujące. Sumy sieciowe zawierają pętlę zwrotną. Wyliczanie połączeń jest celowo usunięte.

RAM wykorzystuje całkowitą minus dostępną. RSS procesu może liczyć strony udostępniane więcej niż raz. Woluminy są pokazywane oddzielnie, nie sumując. Czas zbierania wyklucza transport i malowanie. To jest pulpit nawigacyjny edukacyjny, a nie agent monitorowania produkcji.

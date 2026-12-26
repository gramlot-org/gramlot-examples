# 5. Zawartość menu będąca własnością resolwera

Menu jest właścicielem swojego resolwera bezpośrednio, bez `dataRemote` deklaracji lub osobnego zakresu Data. Zarówno wpisy Export popup, jak i toolbar używają:

```python
menu.menuline(caption="Export").menu(
    resolver="export_menu", resolver_document_id="^document.id",
    resolver_fail="^document.fail", cacheTime=30)
```

Podmenu ładuje się po otwarciu. Zmienione argumenty resolwera unieważniają jego zawartość; widoczne menu przeładowuje się, podczas gdy zamknięte menu czeka do momentu otwarcia. Obowiązuje istniejące zachowanie pamięci podręcznej RpcResolver. Trwałe menu z resolwerem ładuje się podczas montowania.

Punkt końcowy zwraca uporządkowaną `Bag`; etykiety węzłów to stabilne tożsamości wystąpień. Ta lekcja zwraca wszystkie trzy rodzaje rekordów:

```python
result.setItem("current", None, kind="command", command="documenti:export",
    parameters=dict(id=document_id, format="PDF"), disabled="^document.locked")
result.setItem("separator", None, kind="separator")
result.setItem("formats", formats_bag, kind="submenu", caption="Other formats")
result.setItem("recent", None, kind="submenu", caption="Recent documents",
    resolver="recent_menu", resolver_document_id=document_id)
```

Inne formaty to już dostarczona zagnieżdżona Bag. Ostatnie dokumenty mają własny leniwą resolwer, wywoływaną po otwarciu tego podmenu. Podmenu wybiera jedno źródło zawartości. Rekord polecenia nie ma podrzędnej Bag; separator akceptuje tylko swój rodzaj.

Zaznaczony, wyłączony i ukryty mogą zawierać `^` wiązania w zwróconych rekordach. Pozostają aktywne po załadowaniu i nie wymagają kolejnego żądania. Podpisy to tekst dosłowny; dane resolwera nie mogą wstrzyknąć obsługiwaczy zdarzeń wykonywalnych.

Spróbuj dokument 0 dla **Nessuna voce**. Włącz błąd Resolver i otwórz Export dla
**Impossibile caricare / Riprova**. Ponowienie próby jest jawne, nie automatyczne. Wyłącz błąd i otwórz ponownie, aby się odzyskać. Punkt końcowy i schemat Bag są widoczne w języku Python; efekty lokalne odbiorcy są wyświetlane w logic.js.

## Przeczytaj skład

`main` ponownie wykorzystuje `commands` dla obu prezentacji. `export_menu` zwraca pierwszą Bag; `recent_menu` jest wywoływana tylko po otwarciu jej podmenu. Utrzymuj trzy obowiązki osobno: Python tworzy Source, punkt końcowy zwraca dane menu, a przeglądarka Logic obsługuje wybrane polecenie.

# 6. Kompletna przestrzeń robocza dokumentu

Ta sama metoda Python deklaruje popup i stały pasek narzędzi. Przygotowana kolekcja JS rejestruje domyślne polecenia; zawartość centralnej ramki obsługuje ich pięciopolowe komunikaty przy użyciu nazwanych metod Logic i zapisów Data.

Spróbuj Save w obu prezentacjach, Details, wyłączone/ukryte binding, resolver Export, spacery stałe/elastyczne, wbudowane wejście i zagnieżdżony stały pasek. Dwie dodatkowe akcje Save demonstrują potwierdzenie i przechwycenie parametrów przed opóźnieniem. Błąd Resolver celowo nieudolnie kończy punkt końcowy; wyłącz go, aby się odratować.

To jest próbna integracja Python, a nie stabilny interfejs API menu ani wydanie. Wykorzystuje istniejący mechanizm katalogu dodatkowego; wspólne lekcje między hostami pozostają niezmienione.

## Przeczytaj kompozycję

`document_menu` to lista poleceń wielokrotnego użytku. Ta sama lista pojawia się w prezentacjach przestrzeni roboczej. `export_menu` dostarcza zawartość leniwie. Postępuj zgodnie z centralnym odbiorcą, aby zobaczyć, gdzie polecenia aktualizują Data; układ menu nie zawiera stanu biznesowego.

## Etykiety pól

`lbl` deklaruje widoczną etykietę i kojarzy ją z wejściem za pośrednictwem wspólnego labelbox. Nie jest potrzebna oddzielna etykieta HTML ani powtórzona nazwa ARIA.

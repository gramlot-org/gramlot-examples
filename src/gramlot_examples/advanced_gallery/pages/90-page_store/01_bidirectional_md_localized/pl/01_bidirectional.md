# Dwukierunkowe wiązanie Bag

Dwa węzły dataBinder mapują server.order na view.order i view.mirror. Inicjalizacja snapshot poprzedza zmiany na żywo.

1. Zmień pierwszą ilość na 5 i opuść pole: druga staje się 5, a całkowita kwota to 62,50.
2. Zmień drugą ilość na 3: pierwsza podąża za nią, a całkowita kwota na serwerze to 37,50.
3. Wpisz -1: kontroler zapisuje status błędu, zachowując poprzednią prawidłową całkowitą kwotę.
4. Wpisz 4, aby odzyskać.

Oddzielny PageStore buduje swój przepis w main. Jego dataController reaguje na order.quantity i zapisuje całkowitą kwotę i status. Nie jest potrzebny dataSetter, obliczenia po stronie klienta ani RPC. Oryginalny binder jest wykluczone z echa zmian; drugi binder go otrzymuje.

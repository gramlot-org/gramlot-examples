# Kody QR i kody kreskowe

Zmień link na krótką wiadomość i zeskanuj kod QR. Wyczyść pole, aby usunąć obraz.

Wybierz **EAN2** w panelu kodów kreskowych. Jego przykład to `05`. Usuń zero, a widget wyczyści stary kod kreskowy i zgłosi nieprawidłową wartość. Kliknij **Przywróć przykład** aby go przywrócić. Zmiana formatu powoduje załadowanie nowego przykładu.

## Jak działa strona

Każdy panel ma swoje `datapath`. Oba pola tekstowe zapisują do `^.value` podczas pisania, więc edytowanie jednego panelu nie wpływa na drugi. Tekst zachowuje wiodące zera.

Gramlot dostarcza `qrCode` poprzez standardową `drawing` kolekcję. Strona dodaje opcjonalną `barcodes` kolekcję dla `barCode`. Oba widgety renderują się w przeglądarce za pomocą lean-qr i JsBarcode.

Kliknij prawym przyciskiem myszy grupę kodów kreskowych, aby wyświetlić te same formaty w menu. Znacznik wyboru i poleFormat podlegają `^.format`. Oba czytają `=_gramlot.widgets.enum?widget=barCode&property=format` z systemu Data strony. Resolver odczytuje definicję widgetu, dlatego selektor może poprzedzać kod kreskowy.

Towarzysząca Data Bag zawiera początkowy link QR i przykład dla każdego formatu kodu kreskowego. Kontroler odczytuje wybrany przykład przy uruchomieniu, gdy zmienia się format i gdy klikniesz **Przywróć przykład**. Edycja kodu kreskowego zmienia tylko wartość roboczą.

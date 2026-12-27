# Rozmieść pola za pomocą formlet

**Spróbuj:** Przełączaj między jedną a dwiema kolumnami. Te same pola przesuwają się bez utraty wartości; notatka zachowuje własne przesłonięcie pozycji etykiety.

Rozmieść pola w kolumnach i udostępnij ustawienia etykiet. Zmiana układu zachowuje każde pole i jego szkic.

**Używa:** kolekcji 0.3 inputs i layout, labelbox i bindings Source/Data. Bez bazy danych, usługi zapisywania formularzy ani punktów końcowych.

<details>
<summary>Więcej szczegółów</summary>

`formlet` automatycznie zmienia rozmiar lewych etykiet do najszerszej etykiety w każdej renderowanej kolumnie, bez stałych szerokości etykiet. Dostarcza siatkę i udostępnione `lbl_*` / `box_*` wartości domyślne. Deklaracja własna pola wygrywa. Wartości domyślne zawierające wskaźniki rozwiązują się w zakresie Data formlet. Aktualizacje układu zachowują te same kontrolki, fokus i niezatwierdzone teksty. `columns` akceptuje liczbę całkowitą lub listę śladów CSS; `col_min_width` wybiera responsywną siatkę, jak pokazano w GroupBox. Użyj ustawień galerii do podglądu innych pozycji etykiet.

**Przykładowe dane:** `02-formlet_data.tytx` dostarcza początkowy Bag w Python i JavaScript. Wartości domyślne interfejsu inicjują stan interfejsu użytkownika; bindings obsługują późniejsze edycje.

</details>

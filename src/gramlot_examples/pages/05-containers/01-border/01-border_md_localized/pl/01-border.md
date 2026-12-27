# Regiony obramowania i separatory

**Spróbuj tego:** Zmień rozmiar Filtrów i Szczegółów podczas edytowania klienta. Środek zajmuje pozostałą przestrzeń, a podsumowanie wyświetla zaakceptowane Data.

Wyobraź sobie ekran klienta: filtry po lewej, formularz na środku i podsumowanie po prawej. Chcesz, aby użytkownicy mieli więcej miejsca dla formularza bez konieczności zamykania swojej pracy. To właśnie **borderContainer** pomaga Ci zbudować.

A *Region* to po prostu jeden z jego obszarów: góra, dół, lewo, prawo lub środek. Środek zajmuje pozostałą przestrzeń. Nie musisz sam obliczać jego szerokości.

## Spróbuj

Zacznij od przeciągnięcia cienkiej linii obok filtrów. Ta linia to **separator**. Gdy filtry się poszerzają, formularz się zawęża. Puść ją tam, gdzie czujesz się komfortowo: zmieniłeś układ, nie formularz.

Teraz wpisz nazwę klienta z co najmniej dwoma znakami i opuść pole. Spójrz na podsumowanie. Wyświetla Twoją nową nazwę, ponieważ oba miejsca używają tej samej zapisanej wartości. W Gramlot te wspólne wartości są nazywane **Data**.

Dla użytecznego kontrastu wpisz tylko jedną literę. Pole zgłasza, że nazwa jest zbyt krótka, podczas gdy podsumowanie zachowuje ostatnią zaakceptowaną nazwę. Zmień rozmiar panelu ponownie: nawet niedokończona, nieprawidłowa edycja pozostaje w polu. Przesunięcie separatora nie odbudowuje edytora.

## Jak byś to zbudował

Najpierw utwórz borderContainer. Dodaj contentPane dla każdego potrzebnego regionu. Dla lewego panelu ustaw region na left, wybierz początkową szerokość i włącz separator. Dodaj kolejny panel z region ustawionym na center dla głównego formularza. To jest układ: nie potrzebna jest formuła zmiany rozmiaru dla środka.

Minimalne i maksymalne rozmiary utrzymują panel użytecznym, gdy ktoś przeciąga zbyt daleko. Użytkownik klawiatury może wybrać separator i użyć jego klawiszy strzałek.

## Weź jedną ideę ze sobą

Kontener organizuje przestrzeń; pola nadal posiadają swój stan edycji. Użyj **Code** gdy chcesz znaleźć deklaracje regionów, a następnie wróć do przykładu i spróbuj inną szerokość. Następnie **Zagnieżdżone obramowania** pokazuje, jak jeden obszar może zawierać układ własny.

**Przykładowe dane:** `01-border_data.tytx` dostarczają początkowy Bag w Pythonie i JavaScript. Domyślne ustawienia interfejsu inicjują stan interfejsu; bindings obsługują późniejsze edycje.

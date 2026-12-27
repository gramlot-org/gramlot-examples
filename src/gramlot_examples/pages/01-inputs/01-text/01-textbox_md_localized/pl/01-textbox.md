# HTML i komponenty

**Spróbuj tego:** edytuj dowolną z trzech nazw. Współdzielą `customer` w Bag danych. Użyj opcji **Wyczyść nazwę** przycisk: obie deklaracje aktualizują tę samą wartość.

## Dwa sposoby deklaracji kontrolki

| Tag HTML | Komponent Gramlot |
| --- | --- |
| `input(type="text", value="^customer")` | `textbox(value="^customer")` |
| `html_button("Clear", connect_onclick="this.SET('customer', '')")` | `button("Clear", action="this.SET('customer', '')")` |

Tag HTML udostępnia element przeglądarki. Komponent dodaje interfejs Gramlot dla zachowań takich jak walidacja, stan pola lub opcje polecenia. Użyj `html_`
prefiksu, gdy nazwa HTML w przeciwnym razie wybierze komponent, jak w
`html_button` i `button`. `input` już nadaje nazwę tagowi HTML.

Obaj są autoryzowani w Source. Obaj mogą wiązać się z Data. Żaden kod aplikacji nie odczytuje DOM w celu kopiowania wartości między kontrolkami.

## Etykiety i style są współdzielone

Otwórz **Opcje** i zmień pozycję etykiety. Pierwsze dane wejściowe HTML i pierwsze pole tekstowe używają tego samego `lbl` i `lbl_position` mechanizmu: pole etykiety opakowuje kontrolkę. Etykiety nie są wyłączne dla komponentów.

Atrybuty stylu można napisać osobno: `width="100%"`, `padding="8px"`,
`color="..."`. `lbl_` wskazuje etykietę, `box_` opakowanie, i `box_l_` / `box_c_`
kontenery etykiety/kontrolki. Tutaj `box_c_width="100%"` pozwala kontrolce na użycie dostępnej przestrzeni.

Włącz **Aktualizuj podczas wpisywania** wyłączone, edytuj nazwę, a następnie opuść pole. Data zmienia się na `change` zamiast przy każdym naciśnięciu klawisza. **Tylko do odczytu** zatrzymuje wpisywanie; nie zatrzymuje aktualizacji Data, więc każdy przycisk Wyczyść nadal aktualizuje pola.

## Przeczytaj kod

`main` tworzy porównanie. `html_controls`, `components` i `options` buduj każdy punkt. Drugie pole tekstowe zachowuje oryginalny dwuskładnikowy test wiązania; dane wejściowe HTML dodają porównanie bez tworzenia drugiego rekordu.

`01-textbox_data.tytx` dostarcza przykładowego klienta. `default` inicjalizuje tylko opcje interfejsu. Ta strona wprowadza komponenty; lekcje walidacji i przycisku osobno demonstrują ich bogatsze zachowanie.

# checkBoxText

Wählen Sie mehrere Werte aus, während Sie deren **codes** in Data behalten und ihre
**descriptions**. Drei groupBoxes trennen Inline, Popup und Hierarchy. Ein einzelnes Parent begrenzt die Seite auf `34rem`, mit Abstände zwischen Gruppen; es schrumpft auf schmalen Bildschirmen. Die Gruppen organisieren die Steuerelemente, ohne einen neuen Data-Pfad einzuführen, sodass die beiden city-Steuerelemente immer noch denselben Wert gemeinsam nutzen.

Der angrenzende `02-checkbox_text_data.tytx` stellt die anfänglichen city-Codes und die leere options Bag bereit; `main` deklariert nur die Steuerelemente und das Remote-Laden.

## Inline

Das erste Steuerelement lässt aus `popup`: sein Standard ist `False`. Nur die Kontrollkästchen sind sichtbar, ohne Textfeld oder Chevron. Die kompakte Columns comboBox bietet 1, 2 oder 3; `columns="^columns"` beobachtet die Auswahl und `cols="==Number(columns)"` konvertiert seinen Text in die von der Vorlage erforderliche ganze Zahl. Das optionale Read only-Steuerelement bindet `readonly` über alle drei Beispiele.

## Popup und bearbeitbare descriptions

Das zweite Steuerelement verwendet `popup=True`. Sein integrierter Chevron öffnet die gleichen Auswahlmöglichkeiten. Bei beiden city-Steuerelementen ist `value="^cities"`gebunden, sodass eine Änderung des einen den anderen sofort aktualisiert. Der `code` unterhalb zeigt den echten Data-Wert an.

`MI:Milano` paart einen Code mit einer Beschreibung. Anfängliche Data `MI,TO,CO` liest daher
`Milano,Torino,Como`. Fügen Sie `,pa`hinzu, wählen Sie Pavia oder geben Sie es ein, und drücken Sie Enter: Data wird zu `MI,TO,CO,PV`. Entfernen Sie eine Beschreibung, um ihren Code zu entfernen. Löschen Sie den Text oder deaktivieren Sie alle cities für null. Kontrollkästchen bestätigen sofort; der Text bestätigt bei Enter oder wenn Sie das Feld verlassen. Escape verwirft eine unvollendete Bearbeitung.

Unbekannte oder mehrdeutige Beschreibungen bleiben ein Entwurf on Source, lassen Data unverändert und verhindern die Formularakzeptanz. Der Abgleich beachtet Groß- und Kleinschreibung nicht. Verwenden Sie Kontrollkästchen für doppelte Beschriftungen oder Beschriftungen mit Kommas. `_dv_displayedValue` auf dem value-Knoten enthält die aufgelösten Beschreibungen; es ist nicht die gespeicherte Auswahl.

## Hierarchy

`hierarchical=True` verwendet Gramlots Kontrollkästchen-Baum auf dem ursprünglichen Bag erneut. Dieses Beispiel ist inline; fügen Sie `popup=True` hinzu, um denselben Baum im Popup zu platzieren. Markieren Sie **manual** und erweitern Sie es: seine Kinder folgen dem Kontrollkästchen, während **fixed** aktiviert bleibt und nicht bearbeitet werden kann. `checkChildren=True` ist der Standard.

`dataRemote` lädt die options Bag über den kleinen Endpunkt. Der Endpunkt erstellt die Hierarchie und deklariert den deaktivierten Knoten; es ist kein Application-Prüfcode erforderlich. Der Wert enthält Pfade wie `manual.guide`. Verwenden Sie `identifier="code"`
für explizite Codes auf jedem Knoten und `labelAttribute="caption"` für Beschriftungen. Codes in ungeladenen Zweigen werden nach dem Laden erkannt. Die Eingabe lädt nicht die ganze Hierarchie. Siehe **Hierarchische Auswahlmöglichkeiten** für ein Beispiel mit trägen untergeordneten Elementen.

## Remote-Flachauflistungen

Verwenden Sie für flache Datenbankauswahlmöglichkeiten `dbtable` oder einen Endpunkt `method` anstelle von `values`. Die vollständige berechtigte Liste wird geladen, einschließlich aller konfigurierter Bedingungen. Siehe das Datenbank-Kontrollkästchen-Beispiel; hierarchische Bags verwenden weiterhin `dataRemote`.

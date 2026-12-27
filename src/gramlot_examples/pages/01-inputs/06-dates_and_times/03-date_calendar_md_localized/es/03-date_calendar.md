# Calendarios insertados y emergentes

**Prueba esto:** Elige un día en el calendario insertado, luego abre el calendario emergente. Ambos calendarios y el campo de texto siguen la misma fecha.

Selecciona un día o escribe una fecha. El calendario insertado, el emergente y el campo solo de texto comparten el mismo valor de Data. Aprende cuándo usar un calendario junto a la página o dentro de un campo de fecha.

**Utiliza:** la colección de entrada 0.3, labelbox y enlaces de Data tipificados. Sin puntos finales, almacenes ni motor de validación.

<details>
<summary>Más detalle</summary>

```python
fields.dateTextBox(value="^date", lbl="With popup")
fields.dateTextBox(value="^date", lbl="Text only", calendar=False)
fields.dateCalendar(value="^date", lbl="Choose a day")
```

`dateTextBox` tiene un botón de calendario por defecto (`calendar=True`). `dateCalendar` muestra el mismo calendario directamente en la página. Las tres declaraciones utilizan el mismo puntero: elegir o escribir una fecha actualiza cada vista. Data contiene una fecha civil (`D`), nunca el título formateado. **Limpiar** escribe null; **Hoy** y la entrada en lenguaje natural usan la fecha local actual en el navegador. El valor de muestra inicial no establece el día de referencia. Una aplicación puede proporcionar explícitamente `workdate` cuando se pretende una fecha de trabajo diferente.

Usa las flechas para navegar los meses. En la cuadrícula de días, las teclas de flecha se mueven por día/semana, Inicio/Fin se mueven a lunes/domingo, Avanzar Página/Retroceder Página cambia de mes, e Intro o Espacio selecciona. La navegación sola deja Data sin cambios. Alt+Abajo abre el calendario del campo de texto; Escape lo cierra y devuelve el enfoque al campo. Una selección emergente confirma la fecha inmediatamente. El texto inválido permanece como borrador hasta que se corrija o cancele.

El calendario tiene semanas comenzando en lunes; los títulos de mes/día siguen la configuración regional de la página (`it-IT` aquí). **Solo lectura** bloquea los tres controles. Usa Configuración (⚙) en el pie de página de la galería para comparar posiciones de etiqueta. El calendario comparte el `lbl_position`, `lbl_` y `box_` contrato de las otras entradas. Las tarjetas se mantienen dentro de 24rem y los campos de texto dentro de 14rem.

**Datos de muestra:** `03-date_calendar_data.tytx` suministra la Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.

</details>

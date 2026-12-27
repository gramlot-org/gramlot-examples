# Buscar en una lista y seleccionar un valor

**Prueba esto:** Busca un título de entrega y selecciónalo. El segundo campo sigue; la lectura contiene su código en lugar del título mostrado.

Busca un título, almacena su código. Dos campos comparten la misma opción y la misma lista.

**Usa:** la colección de entrada 0.3, labelbox compartido, vinculaciones Source y Data. Sin endpoints ni motor de validación.

<details>
<summary>Más detalle</summary>

Escribe `Exp`, luego presiona Intro o haz clic **Express**. Almacenes Data `express`, mientras ambos campos muestran **Express**. El botón de flecha abre todas las opciones; usa Arriba/Abajo para moverte e Intro para seleccionar. Escape restaura el título confirmado. Vaciar y salir del campo escribe null. Un título desconocido permanece como borrador inválido y no sobrescribe Data.

`values="^choices"` lee `code:Caption` pares separados por comas desde Data. Actualizar ese valor refresca las opciones. `filteringSelect` es un componente; el simple `select` permanece como el elemento HTML nativo.

```python
fields.filteringSelect(value="^choice", values="^choices", lbl="Delivery")
```

Activa el modo de solo lectura sin reemplazar la entrada; las variantes de diseño de etiqueta están en Configuración (⚙) en el pie de la galería. Ambos campos usan el mismo `lbl_` y `box_` contrato que los controles anteriores, con tarjetas compactas y anchos de campo acotados.

**Datos de ejemplo:** `03-filtering_select_data.tytx` suministra el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de UI; las vinculaciones manejan ediciones posteriores.

</details>

# Casillas de verificación de árbol

## Pruébalo

1. Verificar **Documentos** antes de abrirlo. Los elementos secundarios cargados heredan la verificación;
   **Catálogo (perezoso)** lo registra sin solicitar aún sus elementos secundarios.
2. Expandir **Documentos**, luego **Catálogo (perezoso)**. Ahora se llama al endpoint:
   **guía** y **referencia** llegan ya verificados.
3. Desmarcar **guía**. El elemento principal muestra una verificación parcial. Observa **Rutas verificadas**
   cambiar sin escribir un manejador de eventos.
4. Haz clic **Borrar verificaciones** para escribir una cadena vacía en el enlace. **Requerido (bloqueado en)** permanece marcado;
   **No disponible (bloqueado)** permanece sin marcar. Ninguna casilla de verificación puede editarse.

## La declaración

`storepath` señala la Bolsa de datos que contiene los nodos. `checkedPaths` es un enlace bidireccional: el árbol escribe rutas separadas por comas relativas a esa Bolsa, y una aplicación puede cambiar el mismo valor de datos para actualizar las verificaciones.

La `checkedPaths` lista es la única fuente de las verificaciones: cada dibujo las calcula a partir del texto en la dirección, por lo que editar el texto cambia las verificaciones y vaciarla borra cada verificación editable. `checkChildren=True` verifica los descendientes de una ruta verificada. El valor predeterminado ya es verdadero; es explícito aquí para hacer la lección legible. Con falso, cada nodo es independiente. Verificar un elemento principal no busca ávidamente sus elementos secundarios sin resolver. Expandir Catálogo evalúa su `dataRemote`
solucionador; los elementos secundarios que llegan siguen la lista. La Bolsa en caché se reutiliza al reabrirla. Verificar una rama sin resolver directamente también puede iniciar su solucionador.

La Bolsa de ejemplo en `05-checkboxes_data.tytx` proporciona títulos. Solo el atributo de nodo `checked='disabled:on'` o `'disabled:off'` fija una verificación que los clics y la lista no cambian; estos nodos bloqueados no se incluyen en `checkedPaths`. Con `checkChildren` la lista contiene los nodos verificados sin elementos secundarios cargados, por lo que una rama sin resolver se representa a sí misma hasta que sus descendientes cargados la reemplacen. Una rama con elementos secundarios cargados verificados y sin verificar tiene una verificación mixta.

El endpoint de Python solo proporciona la Bolsa perezosa. El componente gestiona la propagación, las verificaciones parciales y el enlace; el ejemplo no necesita comportamiento JavaScript personalizado.

Una `checkedPaths` inicial o actualizada vacía borra las verificaciones editables, preservando
`disabled:on` y `disabled:off`. Nombrar una ruta deshabilitada en el enlace también deja su estado bloqueado sin cambios.

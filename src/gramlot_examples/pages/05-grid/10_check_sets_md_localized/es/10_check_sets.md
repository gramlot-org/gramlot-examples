# Conjuntos de clientes

Presionar **Agregar John**, **Agregar Mark** y **Agregar Fred**. Cada botón agrega una columna de casilla de verificación a la misma cuadrícula. Marque un cliente tanto para John como para Fred: los conjuntos son independientes. Al presionar Agregar nuevamente se mantienen las pertenencias existentes.

## Los datos

El archivo complementario `_data.tytx` proporciona tres registros de clientes, una columna Cliente inicial y tres cadenas vacías bajo `sample.sets`. El ejemplo no utiliza base de datos ni punto final. Cada conjunto almacena IDs de clientes como texto separado por comas; una cadena vacía significa sin miembros. Los valores debajo de la cuadrícula muestran estas cadenas a través de enlaces ordinarios.

## Agregar una columna

Las páginas Python y JavaScript utilizan el método compartido `addSet` Logic en el archivo complementario JavaScript. Cambia la estructura **Bag**, que la cuadrícula ya observa. No reconstruye la cuadrícula ni modifica registros de clientes.

Las columnas de casillas de verificación van primero, con títulos compactos J, M y F. Su `title` retiene el nombre completo para información sobre herramientas y etiquetas accesibles.

Los atributos de columna son:

- `check='multiple'`: casillas de verificación de pertenencia independientes.
- `checked='^.sets.john'`: la cadena de Datos leída y actualizada por esa columna, relativa a la ruta de datos de la cuadrícula.
- `checkedField='id'`: el campo de fila que identifica un cliente; no es el nombre mostrado.

Una estructura de cuadrícula declarativa puede usar los mismos atributos:

```python
struct.column('john', name='John', check='multiple',
              checked='^.sets.john', checkedField='id')
```

Agregar o quitar un ID reemplaza la cadena de Datos, por lo que los enlaces y otras cuadrículas que observan el mismo conjunto también se actualizan. La pertenencia utiliza literal `(',' + value + ',').includes(',' + id + ',')`: `C1` no coincide `C10`y la puntuación no es una expresión regular. Los IDs deben ser cadenas no vacías sin comas.

## Alcance

Esta lección cambia la pertenencia de un cliente visible a la vez; no necesita que se carguen todos los registros. Los IDs ausentes de las filas actualmente cargadas permanecen en el conjunto. Quitar una columna de la estructura no borra su cadena de Datos. Estas columnas externas no son campos de fila y se excluyen de la ordenación y búsqueda de campos ordinarios. La asignación masiva, uniones y diferencias están fuera del alcance de esta lección.

## Combinar conjuntos con búsqueda

Primero agregue las columnas y asigne Acme a John y Fred, Birch solo a John y Cedar solo a Fred.

- **John** muestra Acme y Birch, incluidos los clientes compartidos con otros vendedores.
- **John y Fred** muestra solo Acme: intersección, no unión.
- **Todos** elimina solo el filtro de conjunto; las pertenencias y cualquier búsqueda permanecen sin cambios.

Escribe `Birch` en el campo de búsqueda de la cuadrícula. John sigue mostrando Birch, mientras que John e Fred no muestra filas. Elige Tutti: Birch permanece visible porque la búsqueda aún se aplica. Borra la búsqueda para ver todos los clientes nuevamente.

El parámetro vinculado ordinario `setFilter` contiene campos de columna de casilla de verificación: `john`, `john,fred`o una cadena vacía. El `filterSets` método asegura que esas columnas existan antes de cambiarlo. La cuadrícula resuelve sus `checked` rutas y combina sus pertenencias de ID con AND. Su base `filter`, la búsqueda y la contribución establecida permanecen separadas; borrar o reemplazar una no borra las otras.

Si desactivas John mientras se muestra John, esa fila desaparece inmediatamente de la vista pero permanece en la Bolsa de clientes. Los cambios externos en las cadenas establecidas actualizan la vista también. Ninguna fila se copia, elimina o reescribe mediante filtrado.

El filtrado establecido actualmente requiere una Bolsa residente completa. Una cuadrícula con `windowInfo` rechaza una `setFilter` no vacía en lugar de pretender que las filas cargadas son el resultado completo. El filtrado remoto establecido requiere un futuro contrato de proveedor.

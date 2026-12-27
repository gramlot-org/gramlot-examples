# Área de juego de regiones anidadas

**Prueba esto:** Mueve un control de tamaño y luego arrastra su divisor correspondiente. Ambos actualizan la misma dimensión; los niveles anidados conservan sus propios tamaños.

Este es un pequeño espacio de trabajo de cliente con varios diseños dentro de él. Es deliberadamente más complejo que los primeros ejemplos: navegación, detalles, un editor y salida necesitan espacio. Los controles deslizantes te permiten ver qué contenedor posee qué área.

Si la página te parece complicada al principio, comienza con solo un control deslizante. No necesitas comprender toda la disposición de una vez.

## Pruébalo

Mueve un control deslizante de tamaño de región un poco, luego vuelve atrás. Sigue el límite que se mueve. ¿Pertenece al espacio de trabajo externo o a un diseño dentro de él? Repite con un control deslizante para un nivel diferente.

A continuación, arrastra el mismo separador. Su control deslizante se mueve inmediatamente: ambos controles actualizan el mismo número. Abre el Inspector en Data para seguir `regions.outer.left` mientras mueves el control deslizante de ancho de navegación o su separador. Intenta también una región anidada.

Ahora ingresa un nombre de cliente y una nota. Cambia también una fecha u opción de entrega. Busca los lugares donde esos valores se repiten. Son vistas de Data compartidos, no copias separadas del cliente.

Mueve los controles deslizantes de nuevo. Las regiones se hacen más anchas, más estrechas, más altas o más cortas mientras tus ediciones permanecen. Cierra un cajón, reorganiza otra área y vuelve a abrirla. Ocultar un panel no ha descartado su contenido.

Finalmente, prueba los controles de diseño y radio de esquina. Estos cambian la presentación mientras el mismo espacio de trabajo de cliente permanece activo.

## Cómo un número se convierte en un tamaño

El control deslizante y la región utilizan un puntero simple al mismo número. Los anchos y alturas de región numéricos son píxeles; borderContainer los convierte internamente a CSS. Arrastrar el divisor escribe de vuelta el número restringido a través del binding, por lo que el control deslizante sigue inmediatamente.

```python
sliders.horizontalSlider(value="^regions.outer.left", min=90, max=240, step=1, live=True)
nav = outer.borderContainer(region="left", width="^regions.outer.left",
                            splitter=True, minSize=90, maxSize=240)
```

Cada control deslizante de tamaño utiliza `step=1`. También corrige números recibidos a través del binding: una medición de divisor fraccional como `176.73` se convierte en `177` en Data, luego el panel y la etiqueta siguen ese mismo valor. En Inspector, establece `regions.outer.left`
a `176.73` y observa cómo se estabiliza en `177`. El control deslizante escribe solo cuando la corrección es necesaria; un número ya en la cuadrícula de pasos no se escribe de nuevo.

No hay sufijo de formato ni controlador de sincronización. `regions` es simplemente la rama Data elegida por este ejemplo; no es un parámetro especial de contenedor. Puede encontrar los siete enlaces compartidos de tamaño en **Código**.

Los contenedores anidados siguen teniendo una responsabilidad simple: cada uno organiza sus propios hijos inmediatos. El contenedor externo no calcula las posiciones de cada campo dentro del editor.

## Qué llevar a su propia página

Construya primero el diseño externo, luego asigne a una región su propio contenedor solo cuando necesite áreas independientes. Conecte los tamaños a Data si los usuarios o la lógica de la aplicación necesitan controlarlos. Los divisores ordinarios son suficientes cuando solo desea que las personas cambien el tamaño arrastrando.

**Datos de ejemplo:** `05-nested_lab_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan las ediciones posteriores.

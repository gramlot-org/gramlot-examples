# Composición y reutilización

Las páginas Python son código Python ordinario. Los métodos, funciones, importaciones y bucles te permiten construir una interfaz útil a partir de bloques pequeños y legibles. Las páginas JavaScript utilizan el mismo modelo de composición con funciones e importaciones de módulos.

Comienza con **Color Maker: un bloque, tres contextos**. Construye un editor RGB tres veces, para fondo, texto y sombra. Cada instancia recibe un
`datapath`; el bloque en sí solo conoce rutas relativas como `^.red` y `.rgb`.

## ¿Qué hace que un bloque sea reutilizable?

- Pasa el nodo Source principal a la función: determina dónde vive el bloque.
- Vincula valores locales con rutas relativas: el principal determina qué Data utiliza.
- Pasa diferencias visibles como argumentos, como un título y valores iniciales.
- Evita identificadores DOM fijos y rutas Data absolutas dentro del bloque.

Las rutas de datos diferentes proporcionan valores independientes. La misma ruta de datos deliberadamente comparte valores. Ninguno crea un nuevo tipo de widget ni requiere registrar una colección. Una colección es necesaria cuando contribuyes nuevos componentes en tiempo de ejecución, no simplemente para reutilizar una función que crea nodos Source existentes.

## Mueve un método a un módulo

Extrae `color_rgb(self, pane, title, rgb)` del Color Maker hacia
`mywidgets.py`, elimina `self`, y mantén su cuerpo sin cambios. Luego usa Python ordinario:

```python
from gramlot import Page as BasePage
from mywidgets import color_rgb

class Page(BasePage):
    def main(self, root):
        for name in ("first", "second", "third"):
            color_rgb(root.section(datapath=name), name, (128, 128, 128))
```

`mywidgets` debe ser importable en el entorno del servidor Python, como cualquier otro módulo Python. Este es código del proyecto, no un módulo proporcionado por Gramlot. El entorno incluye la `inputs` colección utilizada por este ayudante; la página no repite esa declaración. Si también reutilizas la apariencia del Color Maker, incluye su CSS en los recursos de tu página.

En JavaScript, exporta el equivalente `colorRgb(pane, title, rgb)` función desde un módulo e impórtala en el módulo Page. Mantén también explícitas sus dependencias de colección y CSS. No es necesaria una clase Logic personalizada del navegador: los controles deslizantes, enlaces, una dataFormula y la acción breve del botón Random existentes proporcionan su comportamiento.

En Color Maker, la paleta flotante es propietaria de la selección y su única acción Random. El ayudante RGB extraído no necesita ninguno: aún recibe solo su principal, título y canales iniciales. La página completa también carga `layout` para `floatingPane`.

## Anima el mismo modelo reactivo

**Criba de Eratóstenes** añade tiempo al modelo: un temporizador del controlador llama a un paso de algoritmo, ese paso actualiza Data, y los bindings cambian la cuadrícula. Manual Step y la reproducción cronometrada llaman al mismo método. Start, Pause y Reset hacen visible esa separación; la lección explica el intervalo del temporizador y su ciclo de vida.

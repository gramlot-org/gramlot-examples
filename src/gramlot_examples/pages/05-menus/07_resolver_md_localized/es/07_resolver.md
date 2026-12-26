# 5. Contenido de menú propiedad del Resolver

Un menú posee su resolver directamente, sin una `dataRemote` declaración o un ámbito de Data separado. Tanto las entradas Export del popup como de la barra de herramientas usan:

```python
menu.menuline(caption="Export").menu(
    resolver="export_menu", resolver_document_id="^document.id",
    resolver_fail="^document.fail", cacheTime=30)
```

El submenú se carga cuando se abre. Los argumentos del resolver cambiados invalidan su contenido; los menús visibles se recargan, mientras que los menús cerrados esperan hasta que se abran. Se aplica el comportamiento de caché de RpcResolver existente. Un menú permanente con un resolver se carga al montarse.

El endpoint devuelve un `Bag`; las etiquetas de nodo son identidades de ocurrencia estables. Esta lección devuelve los tres tipos de registro:

```python
result.setItem("current", None, kind="command", command="documenti:export",
    parameters=dict(id=document_id, format="PDF"), disabled="^document.locked")
result.setItem("separator", None, kind="separator")
result.setItem("formats", formats_bag, kind="submenu", caption="Other formats")
result.setItem("recent", None, kind="submenu", caption="Recent documents",
    resolver="recent_menu", resolver_document_id=document_id)
```

Otros formatos es un Bag anidado ya proporcionado. Documentos recientes tiene su propio resolver perezoso, llamado cuando se abre ese submenú. Un submenú elige una fuente de contenido. Un registro de comando no tiene Bag secundario; un separador solo acepta su tipo.

Checked, disabled e hidden pueden contener `^` bindings en los registros devueltos. Permanecen activos después de cargar y no requieren otra solicitud. Los títulos son texto literal; los datos del resolver no pueden inyectar manejadores de eventos ejecutables.

Prueba el documento 0 para **Nessuna voce**. Habilita error de Resolver y abre Export para
**Impossibile caricare / Riprova**. Reintentar es explícito, no automático. Deshabilita el error y reabre para recuperar. El endpoint y esquema de Bag son visibles en Python; los efectos locales del receptor se muestran en logic.js.

## Lee la composición

`main` reutiliza `commands` para ambas presentaciones. `export_menu` devuelve el primer Bag; `recent_menu` se llama solo cuando se abre su submenú. Mantén las tres responsabilidades separadas: Python crea Source, el endpoint devuelve datos de menú y el Logic del navegador maneja un comando elegido.

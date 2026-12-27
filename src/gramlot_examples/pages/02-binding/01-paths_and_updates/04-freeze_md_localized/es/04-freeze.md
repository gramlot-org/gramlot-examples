# Diferir actualizaciones estructurales con freeze

Presiona **Freeze**, incrementa el recuento de Data y elimina el último elemento dos veces. El recuento se actualiza inmediatamente. La lista sigue mostrando sus tres elementos originales. Presiona **Thaw** y la lista muestra el elemento restante.

La barra de comandos llama a las acciones nombradas de la página. Freeze y Thaw actúan sobre la rama Source de la lista. Los enlaces de datos permanecen activos mientras el renderizador pospone los cambios estructurales en esa rama.

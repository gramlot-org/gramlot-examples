# Vinculación bidireccional de Bag

Dos nodos dataBinder asignan server.order a view.order y view.mirror. La inicialización de snapshot precede a los cambios en vivo.

1. Cambie la primera cantidad a 5 y deje el campo: la segunda se convierte en 5 y el total se convierte en 62.50.
2. Cambie la segunda cantidad a 3: la primera sigue y el total del servidor se convierte en 37.50.
3. Ingrese -1: el controlador escribe un estado de error, conservando el total válido anterior.
4. Ingrese 4 para recuperarse.

El PageStore separado construye su receta en main. Su dataController reacciona a order.quantity y escribe el total y el estado. No se necesita dataSetter, cálculo del cliente ni RPC. El vinculador originador se excluye del eco de cambio; el otro vinculador lo recibe.

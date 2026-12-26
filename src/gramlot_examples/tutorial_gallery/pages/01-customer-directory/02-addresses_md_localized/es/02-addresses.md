# Reutilizar un formulario de dirección

Ada quiere que los paquetes se envíen a **Roma** y las facturas se envíen a **Milán**. Completa esas ciudades. Cambia la ciudad de envío a **Turín**. Mira las dos vistas previas: una cambia y la otra todavía dice Milán.

Abre **Código**. El mismo ayudante de dirección construye ambos editores. Cada llamante asigna a su formlet un **datapath**, la rama donde comienzan los bindings relativos. El campo de ciudad por lo tanto lee y escribe ya sea la ciudad de envío o la ciudad de facturación. El punto en su ruta hace que esa ubicación sea relativa a su propio formlet.

**Verifica tu comprensión.** ¿Dónde agregarías un código postal para ambas direcciones? Agrega el campo una vez en el ayudante. Ambos formularios lo adquieren y cada instancia mantiene su propio valor.

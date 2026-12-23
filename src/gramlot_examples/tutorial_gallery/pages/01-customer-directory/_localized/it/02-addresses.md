# Riutilizzare un modulo di indirizzo

Ada vuole che i pacchi vengano spediti a **Roma** e che le fatture vengano inviate a **Milano**. Inserisci queste città. Cambia la città di spedizione in **Torino**. Guarda le due anteprime: una cambia, mentre l’altra continua a mostrare Milano.

Apri **Codice**. Lo stesso helper per gli indirizzi crea entrambi gli editor. Ogni chiamante fornisce al proprio formlet un **datapath** diverso, il ramo da cui partono i binding relativi. Il campo della città legge e scrive quindi la città di spedizione oppure quella di fatturazione. Il punto nel suo percorso rende la posizione relativa al formlet stesso.

**Verifica di aver capito.** Dove aggiungeresti un codice postale per entrambi gli indirizzi? Aggiungi il campo una sola volta nell’helper. Entrambi i moduli lo avranno e ciascuna istanza manterrà il proprio valore.

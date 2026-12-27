# Modifica dei clienti in più finestre

Le pagine in iframe diretti e annidati e le finestre connesse usano i propri PageStore,
con un unico WebSocket fisico nella galleria principale. Ogni pagina può leggere e salvare.

Scegli lo stesso cliente in **Cliente da caricare** nel frame diretto e in una finestra connessa. Modifica il suo nome e
salvalo nella finestra, poi ricarica la pagina nel frame per vedere il valore salvato. Ripeti
la procedura dal frame annidato. Quando una pagina salva, non sovrascrive la bozza di un'altra pagina: le modifiche al database diventano visibili lì al ricaricamento. Viene mantenuto l'ultimo salvataggio riuscito; questo esempio non prevede la sincronizzazione automatica né la risoluzione dei conflitti tra bozze. Chiudendo una finestra principale si chiudono anche le finestre discendenti connesse.

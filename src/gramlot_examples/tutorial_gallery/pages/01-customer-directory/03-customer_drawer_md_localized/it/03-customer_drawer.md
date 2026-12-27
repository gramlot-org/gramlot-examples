# Tieni il riepilogo a portata di mano

Ada vuole ricevere sia i pacchi sia le fatture a Roma. Premi **Usa l’indirizzo di spedizione per la fatturazione**. Ora il riepilogo mostra Roma per entrambi gli indirizzi. Chiudi **Riepilogo** usando la maniglia del pannello laterale e cambia **Città di spedizione** in **Torino**. Prima di riaprirlo, prevedi quale città apparirà accanto a **Fatturare a**.

Ora **Spedire a** mostra Torino, mentre **Fatturare a** mostra ancora Roma. Il riepilogo della spedizione segue un binding; la città di fatturazione cambia solo quando qualcuno ne richiede una copia. Premi di nuovo il comando per impostare Torino per entrambi. Nascondere il pannello laterale non ha cancellato nessuno dei due indirizzi.

In **Code**, confronta il comando della barra degli strumenti con i campi del riepilogo. Se il cliente volesse che l’indirizzo di fatturazione seguisse *sempre* quello di spedizione, servirebbe comunque un comando per copiare l’indirizzo? Questo requisito si potrebbe soddisfare con un binding condiviso. In questo caso, una copia singola e intenzionale mantiene i due indirizzi distinti e significativi.

# Scelte gerarchiche

Apri **Documents** e seleziona il ramo dei documenti senza espanderlo. In Python e JavaScript, `eagerCheck` carica subito gli elementi secondari di **catalog**. I percorsi selezionati mostrano `documents.catalog.guide` e `documents.catalog.reference` mentre il ramo è ancora chiuso. Espandi il ramo per esaminare i due elementi selezionati. **Clear** rimuove la selezione modificabile. Gli elementi fissi e bloccati mantengono il loro stato originale.

Il Data Bag iniziale contiene i due elementi disabilitati e i relativi attributi di selezione. Un ramo remoto fornisce gli elementi secondari del catalogo. Lo stesso widget checkBoxText visualizza l'albero, applica gli stati di disabilitazione e scrive in Data i percorsi selezionati. Escape chiude il popup.

Una gerarchia può anche usare codici di nodo univoci come identificatori. Gli attributi code e caption consentono di cambiare i nomi visualizzati, mantenendo invariata l'identità salvata delle selezioni.

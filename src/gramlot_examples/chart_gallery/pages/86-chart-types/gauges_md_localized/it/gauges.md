# Indicatori

Mostra un valore su un quadrante con lancetta, un anello di avanzamento o un arco semicircolare.

## Prova

Sposta **Value**. I tre indicatori in alto seguiranno il valore. Imposta **Value** sopra **Max** o sotto **Min**: la lancetta si ferma al limite, ma il testo mostra comunque il valore reale. Modifica **Min** e **Max** per ridimensionare il quadrante.

Modifica **Thresholds**. Ogni coppia `value:color` fa iniziare un colore a quel valore e lo applica ai valori superiori. Sotto il primo valore, l’indicatore usa il colore di accento del tema. Un colore può essere un nome o un codice esadecimale, perché le coppie sono separate da virgole. Scrivi `0:#67c23a,65:#e6a23c,85:#c23531` per iniziare con il verde.

Modifica **Mask**. `{}` rappresenta il valore: `{} %`, `{} of 100`, `CPU {}`.

Scegli **Presentation**. Imposta la presentazione dell’indicatore in basso. I tre indicatori in alto hanno una presentazione fissa: `needle`, `ring` e `arc`.

L’indicatore in basso legge `^.cpu?percent`: il valore è l’attributo `percent` del nodo Data `.cpu` e il cursore modifica quell’attributo.

## Leggi le dichiarazioni

- `gauge('^.value', ...)` accetta il valore del nodo come primo argomento, come `span`. L’indicatore non scrive mai in Data.
- `min`, `max`, `mask`, `thresholds`, `presentation` e `caption` accettano associazioni `^`. Una modifica ridisegna l’indicatore.
- `^.cpu?percent` punta a un attributo di un nodo Data. `gauges_data.tytx` ne imposta il valore iniziale a 38.
- Se Data è vuoto, viene mostrato un avviso informativo, Nessun valore, con Altre informazioni; mai zero.
- Colori, sfondo e testo seguono il tema chiaro o scuro.

## Cosa insegna

Per un solo valore non servono righe né uno store. L’elemento legge la stessa sintassi dei puntatori degli altri nodi e conserva le proprie impostazioni in Data, così un controller o un modulo può modificarle.

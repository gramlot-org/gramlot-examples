# Grafici e tempo

`chartPane` crea il grafico condiviso e le relative impostazioni. `storepath` identifica il
Bag originale delle righe; `configpath` identifica il Bag della configurazione. Entrambi si trovano in Data.
Il TYTX adiacente fornisce i dati di vendita mensili già preparati e la configurazione iniziale,
quindi la pagina contiene solo la dichiarazione del componente. Non serve alcun database.

Apri **Impostazioni del grafico** per modificare il motore, il tipo di grafico, la categoria, le
misure selezionate, i colori e gli assi. Sono disponibili solo i tipi implementati dal motore scelto.
I motori esterni vengono caricati quando li selezioni. La configurazione e le righe non vengono copiate
in un’implementazione del grafico gestita dall’applicazione.

La categoria iniziale è Region e la misura è Revenue. In Animazione temporale,
scegli Month e usa Riproduci, Pausa, Precedente, Successivo o il cursore. Le righe sono già
suddivise per mese: il grafico non calcola aggregazioni aziendali. Durante la riproduzione, gli assi
mantengono intervalli stabili. Disattivata, viene mostrata l’intera selezione.

Confronta ECharts, Plotly e Vega. Per uPlot scegli Lines e Rank come categoria:
uPlot richiede un asse X numerico. Una configurazione non supportata rimane visibile
con un messaggio di errore esplicativo; non viene convertita silenziosamente.

Il grafico conserva la propria configurazione quando cambia il Bag Data. Questo esempio
illustra la configurazione del grafico e la riproduzione temporale; la preparazione dei dati
geografici e le query al database sono trattate nei rispettivi esempi host.

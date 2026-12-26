# Echo e shell local

O terminal superior está conectado à `echo` sessão. Digite: cada tecla vai para o servidor e volta. **Enter** inicia uma nova linha. A barra acima mostra os valores que o componente escreve em Data: `connected`, `columns` e `rows`. Redimensione a janela e as colunas mudam.

Em um servidor de desenvolvimento (`GRAMLOT_DEV` definido) um segundo terminal abre a `shell`
sessão: um shell local em um pseudo-terminal. Tente `ls`, `top` ou `vim`, as setas,
**Tab** e **Ctrl-C**. O tamanho do terminal alcança o shell, então `top` redesenha no novo tamanho.

A Page declara `terminal(session='echo')`. A PageStore declara a sessão com o `@terminal` decorador: um método assíncrono que recebe a sessão e utiliza `read`, `write` e `resized`. Os bytes viajam em um WebSocket próprio,
`/gramlot/terminal`, não através de Data. `write` aguarda enquanto a tela tem 1 MB ainda não escrito, então o shell não é lido mais rápido do que o navegador consegue desenhar.

O shell é executado com os direitos do processo do servidor. Nunca é oferecido em um servidor sem `GRAMLOT_DEV`. Responde apenas a uma conexão desta máquina (`session.client` é um endereço de loopback), porque um programa em outra máquina pode enviar qualquer `Host` cabeçalho. Também responde apenas a uma página aberta em `localhost` ou
`127.0.0.1` (`session.host`): a verificação de origem do socket compara `Origin` com
`Host`, que uma página de rebinding de DNS em um navegador local pode tornar igual.

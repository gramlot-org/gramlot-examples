# Carregar escolhas com um retorno de chamada do navegador

**Experimente:** Procure por Exemplo 02 e escolha um resultado. O retorno de chamada do navegador lê um Bag local; o código selecionado aparece em ambos os campos sem uma chamada de servidor.

Procura em 100 amostras aleatórias geradas uma vez nesta página. O retorno de chamada lê um Data Bag, sem uma solicitação de servidor.

**Usa:** a coleção de entrada 0.3, caixa de rótulo compartilhada, vinculações Source e Data e Logic do navegador nomeada. Sem pontos de extremidade ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

Procurar `Sample 02` para ver as amostras 020–029, depois escolha uma. O segundo campo recupera sua legenda do código selecionado. Procurar novamente não regenera os valores aleatórios: inspecione `samples` no inspetor Data para ver os mesmos 100 registros.

Python declara o controle e nomeia seu método Logic do navegador:

```python
fields.callbackSelect(value="^choice", callback="searchChoices", lbl="Sample")
```

O método Logic recebe `(node, kw)`. `_querystring` pede correspondências; `_id` pede o registro de um código já em Data. Retorna `{rows, identifier: 'id', caption: 'name'}`. As linhas são objetos com códigos e legendas de string. O exemplo os lê de um Data Bag inicializado por um controlador de inicialização comum. Nenhum ponto de extremidade, código DOM manual ou segundo estado de aplicação é necessário.

Um retorno de chamada também pode retornar uma Promise. O controle mostra estado pendente e descarta respostas de pesquisas substituídas ou controles removidos. Falhas de retorno de chamada aparecem abaixo da entrada. O mesmo código/legenda, teclado e regras de rascunho inválido se aplicam como no select Filtragem.

Ative o modo somente leitura sem substituir a entrada; variantes de layout de rótulo estão em Configurações (⚙) no rodapé da galeria. Ambos os campos usam o mesmo `lbl_` e `box_` contrato que os controles anteriores, com cartões compactos e larguras de campo limitadas.

</details>

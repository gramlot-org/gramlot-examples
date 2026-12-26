# Monitor do sistema

O monitor do sistema é o **Tempo real** família da galeria Avançada:
`advanced_gallery/pages/10-realtime`. É uma lição de desenvolvimento. Requer checkouts de desenvolvimento conectados de Gramlot, gramlot-examples e gramlot-py-server com a coleção de gráficos. Do checkout do servidor Python:

```sh
python -m pip install -e '.[system-monitor]'
python -m gramlot_py_server.gallery.base.system_monitor --gallery --port 8905
```

Na galeria, abra **Monitor do sistema**. As abas mostram o painel de trabalho, uma explicação guiada e seu código fonte Python.
**Ondas seno em streaming** e **Análise de microfone** estão na galeria Base (`pages/10-realtime`): precisam apenas do navegador. Este host opcional se vincula apenas a localhost. Leia [a lição](system_analysis.md); depois `Page.main()` para a composição. O mesmo módulo de página inclui `PageStore`; que possui o limite de controle/métricas; e `PsutilHandler`; que retorna um Bag para o controlador aplicar aos Data. Uma lista circular fixa visita um manipulador por tick, lendo apenas quando em execução e um painel relacionado está aberto.

Para o painel de controle independente:

```sh
python -m gramlot_py_server.gallery.base.system_monitor --port 8904
```

- `/`: painéis móveis com barras por núcleo, rosquinhas de RAM/Swap, grade de processos,
  histórico, atividade/capacidade de disco e interfaces. **Adicionar painel → Memória de processo**
  mostra barras RSS horizontais (10, 20, 50 ou todos os processos). A grade de processos permanece
  completa; as grades oferecem pesquisa compartilhada e filtros de coluna. A página usa uma barra de ferramentas de menu padrão com ícones SVG Play/Stop. O exemplo possui um pequeno intervalo asyncio; um pulso Data ativa um controlador PageStore comum. Nenhuma API de timer é adicionada ao núcleo ou servidor. Cada página possui seu próprio histórico e linhas de base de CPU. As primeiras taxas desconhecidas permanecem ausentes. Os somatórios de rede incluem loopback. A enumeração de conexão foi intencionalmente removida.

RAM usa total menos disponível. O RSS do processo pode contar páginas compartilhadas mais de uma vez. Os volumes são mostrados separadamente, não somados. O tempo de coleta exclui transporte e pintura. Este é um painel de ensino, não um agente de monitoramento de produção.

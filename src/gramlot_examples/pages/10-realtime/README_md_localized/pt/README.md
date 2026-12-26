# Tempo real

Estas páginas mostram Dados que mudam muitas vezes por segundo e os gráficos que os seguem através de bindings comuns.

- **Ondas de seno em streaming:** um timer do navegador substitui a mais antiga de 600 amostras
  em um Bag; o gráfico compartilhado é redesenhado a partir dos Dados.
- **Análise de microfone:** o navegador captura amostras de microfone sob demanda
  e atualiza os gráficos de forma de onda e espectro. O áudio permanece no navegador.
- **Monitor de sistema** (galerias Python com o `system-monitor` extra): o
  servidor lê dados de CPU, memória, processo, disco e rede com psutil e
  entrega para painéis de dashboard móveis.

# Tempo real

Estas páginas mostram dados que mudam muitas vezes por segundo e os gráficos que os acompanham através de vinculações ordinárias.

- **Ondas senoidais em transmissão:** um temporizador do navegador substitui a amostra mais antiga de 600 amostras
  em um Bag; o gráfico compartilhado é redesenhado a partir dos dados.
- **Análise de microfone:** o navegador captura amostras de microfone sob demanda
  e atualiza gráficos de forma de onda e espectro. O áudio permanece no navegador.
- **Sintetizador:** teclas e controles pressionados escrevem dados; um módulo Logic toca
  as notas com Web Audio e mostra a saída nos mesmos gráficos.
  Mova o joystick para a esquerda ou direita para tremolo e para cima ou para baixo para vibrato.
- **Monitor do sistema** (galerias Python com o `system-monitor` extra): o
  servidor lê dados de CPU, memória, processo, disco e rede com psutil e
  os entrega para painéis de painel móveis.

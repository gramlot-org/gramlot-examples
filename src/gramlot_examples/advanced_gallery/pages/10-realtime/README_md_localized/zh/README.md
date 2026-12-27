# 系统监视器

系统监视器是 **实时** 高级库的家族：
`advanced_gallery/pages/10-realtime`。这是一个开发课程。它需要连接的 Gramlot、gramlot-examples 和 gramlot-py-server 开发检出以及图表集合。从 Python 服务器检出：

```sh
python -m pip install -e '.[system-monitor]'
python -m gramlot_py_server.gallery.base.system_monitor --gallery --port 8905
```

在库中，打开 **系统监视器**. 标签显示工作仪表板、引导式说明及其 Python 源代码。
**流式正弦波** 和 **麦克风分析** 在基础库中（`pages/10-realtime`）：它们仅需要浏览器。此可选主机仅绑定到本地主机。阅读 [课程](system_analysis.md)，然后 `Page.main()` 了解组合。同一页面模块包括 `PageStore`，它拥有控制/指标边界，以及 `PsutilHandler`，它为控制器返回一个 Bag 以应用于 Data。固定的循环列表每个时刻访问一个处理程序，仅在运行时读取且相关面板打开时读取。

对于独立仪表板：

```sh
python -m gramlot_py_server.gallery.base.system_monitor --port 8904
```

- `/`：可移动面板带每核心柱状图、RAM/交换甜甜圈、进程网格、
  历史、磁盘活动/容量和接口。 **添加面板 → 进程内存**
  显示水平 RSS 柱状图（10、20、50 或所有进程）。进程网格保持
  完整；网格提供共享搜索和列过滤。页面使用带 SVG 播放/暂停图标的标准菜单工具栏。示例拥有一个小的 asyncio 间隔；Data 脉冲激活一个普通的 PageStore 控制器。没有向核心或服务器添加计时器 API。每个页面拥有自己的历史和 CPU 基线。未知的初始速率保持缺失。网络求和包括环回。连接枚举被有意删除。

RAM 使用总计减去可用。进程 RSS 可能多次计算共享页面。卷分别显示，不汇总。收集时间不包括传输和绘制。这是一个教学仪表板，不是生产监控代理。

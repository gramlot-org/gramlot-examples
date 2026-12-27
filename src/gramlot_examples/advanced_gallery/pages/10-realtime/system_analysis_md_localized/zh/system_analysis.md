# 系统监视器

> **你将学到什么**
>
> 一个小型服务器间隔在 Data 中发出脉冲。一个正常的 dataController 访问
> 固定循环列表中的一个处理程序。处理程序返回一个 Bag；控制器
> 将结果写入 Data，WebSocket 绑定更新视图。

## 试试看

在 Node 或 Bun 上运行此示例需要可选的 `systeminformation` 包。在服务器上运行 `npm install systeminformation@latest` 或 `bun add systeminformation@latest` 安装该包，然后重启示例库。首次测量时才会加载该包。如果尚未安装，页面会显示安装提示。

CPU 核心、内存、进程和网络活动开始打开。移动、调整大小或 最大化它们的窗口。 **添加面板** 打开其他视图。 **停止** 禁用 读数； **播放** 再次启用它们。关闭一个窗口以停止其读数，除非 另一个打开的窗口需要相同的处理程序。

每个窗口使用 `constrainTo` 与下方工作区的 Source 引用 控件。百分比指的是工作区，因此 初始四个面板共享可用空间，最大化一个面板会 保持采样控件可访问。

**每隔** 是列表中位置之间的间隔，而不是整个扫描。 列表构建一次，当面板关闭时永远不会缩短。每个刻度推进 一个位置，包括跳过的位置；在最后一个之后，它返回到第一个。 非活跃的面板不会导致下一个处理程序在同一刻度内运行。

## 阅读三个类

`Page`, `PageStore` 和 `PsutilHandler` 在此模块中连续出现。没有 隐藏在代码窗格中的单独收集器。

- `Page` 构成共享的浮动窗格、图表、网格和工具栏。它的
  `readings` 映射声明每个面板需要哪些测量族。
- `PageStore.main()` 构造唯一的处理程序列表并声明控制器
  观察 `clock.tick`. `clock.index` 记录 Data 中的下一个位置。
- `PsutilHandler` 提供 `psutil_*` 方法。每个方法收集一个族
  并返回一个新的 Bag。它不会写入页面的 Data。

## 跟随一个刻度

```text
example's asyncio interval → clock.tick → dataController
  → next position in the circular list
  → running and a related panel open?
  → handler returns Bag → controller updates metrics
  → WebSocket deltas → chartView / frameGrid
```

间隔是任务的职责 `on_startup`，钩子是 `PageStore` 用于持续整个页面时间的工作。服务器在其事件循环中启动任务，在
`main(root)`之后。页面关闭时服务器取消任务。
`asyncio.sleep()` 给事件循环在刻度之间时间。 普通控制器同步运行当 `clock.tick` 改变。没有 `_timing` 支持或计时器服务在核心或服务器集成中， 没有浏览器轮询或样本确认。

任务使用写入 Data `await self.run_sync(...)`。服务器在相同路径和相同锁下运行该 函数，就像控制器和绑定器 更改一样。因此计时器和绑定器不会同时修改页面 Data。

该任务需要一个生命周期长于请求的事件循环。Uvicorn 和 Kajenn 提供这样的循环。Flask 和 Django 无法打开本课，错误为“PageStore.on_startup 需要一个生命周期长于请求的事件循环”。

`control` 保存运行状态、间隔、历史窗口、进程限制和面板状态。
`metrics` 保存生成的行和状态。 `clock` 保存脉冲和游标。失败的读取器写入 `error` 并将运行状态设置为假。播放恢复环。跳过的速率读取器丢弃其基线，以便重新打开它不会重用过时的间隔。

## Bag 和绑定

浏览器使用 `datapath='monitor'` 和相对绑定。空图表/网格 Bag 在第一个异步服务器快照之前存在，因为网格在附加时需要其存储。后续数据更改通过 `dataBinder`.

控制器仅应用返回的系列。历史点被追加和修剪，而不是替换所有指标。磁盘容量每次使用次数读取一个挂载，保留其他挂载；分区列表次数移除消失的挂载。共享读取器在环中出现一次，即使两个面板使用它们。

## 理解测量值

一个系列可能涉及多个 OS 调用： `process_iter` 扫描所有进程，比内存读取更昂贵。循环在次数之间产生，但无法中断同步的 psutil 读取。CPU 和 I/O 速率使用每个系列的单调运行时间；首次读取和重置计数器未知，不是假零。进程 CPU 基线使用 PID 加创建时间。进程 CPU 100% 表示一个核心。

历史保留 1、5 或 15 分钟，每个系列最多 1,801 个点。RAM 和交换分别读取，因此其图表组合最新可用值。RAM 是
`total - available`；进程 RSS 可以重复计算共享页面。网络总计包括环回。挂载容量不求和。不读取全局连接。

## 在本地运行

安装 `gramlot-examples[system-monitor]` 并使用启用了 WebSocket 的本地 Python 监视器启动器。该页面在 Uvicorn 和 Kajenn 服务器上运行。它测量服务器计算机，而不是浏览器。收集时间不包括传输和渲染。关闭页面以取消其间隔。

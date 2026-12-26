# 开始和处置页面行为

**尝试一下:** 比较启动跟踪，冻结分支并将其删除。观察哪些更新等待解冻，哪些清理在删除时运行。

启动和停止分支，然后将其删除。你会学到其生命周期操作何时运行，以及哪些工作随该分支结束。

**使用:** Source、Data、controllers 和生命周期（0.2.0）；模块布局来自 0.2.5。

<details>
<summary>更多详情</summary>

**目标:** 预测分支何时启动以及删除时哪些工作结束。

**此课程前置要求:** [c03 · 命名逻辑](../01-logic/03-named_logic.md), [c06 · 按钮控制器](../02-actions/01-button_controller.md), [b08 · 冻结](../../02-binding/01-paths_and_updates/04-freeze.md).

## 阅读页面

同一分支包含三个命名控制器。每个标记不同的钩子：

```python
observed.dataController(func="record", stage="init", _init=True)
observed.dataController(func="record", stage="built", _onBuilt=True)
observed.dataController(func="record", stage="start", _onStart=True)
```

示例伴侣在这些钩子之前提供初始跟踪和计数。 `_init` 安装初始行为， `_onBuilt` 在第一次成功构建后，以及 `_onStart` 在就绪后。单独的计时器控制器使用 `_timing=1` （秒）。钩子延迟（如果为数字）以毫秒为单位。跟踪和计数是普通 Data，显示在可移除分支外。

Inspector 通过其 `nodeId` 找到分支，使用 `gramlot.src.builder.nodeById('observed')`，分支删除后会抛出异常，然后使用 `gramlot.dom.getDomNode(sourceNode)` 和 `getBaseSourceNode(domNode)` 进行只读身份查询。它不会改变 DOM。 `nodeId` 定位 Source；单独的 HTML `id` 定位呈现的元素。

## 尝试并预测结果

1. 打开页面：钩子跟踪变为 `init → built → start`。Data ticks 从 1 开始，因为计时器也有 `_onStart=True`.
2. 按 Inspector：期望 `Source → DOM → same Source`.
3. 冻结；等待两秒。Data ticks 和分支内已构建的数字都继续增加。冻结延迟结构 Source 投影，而不是对现有绑定文本的更新。
4. 解冻：三个钩子不会再追加。比较 b08，其中待处理的结构删除出现在解冻时。
5. 删除分支并等待两秒：其 DOM 消失，钩子跟踪保持不变，计数停止。计时器取消从停止的计数器观察；页面不会发明处置钩子。Inspector 现在报告 `Source branch absent`。重新加载以恢复原始分支。

## 改变并自检

在 Python 计时器声明中更改 `_timing=1` 为 2（或 `_timing: 2` 在 JS 中），然后重新加载。

**答案:** 初始启动仍然增加一个计数；后续计数大约间隔两秒。不要更改 `_onStart` 为 2 期望秒数：其数字延迟使用毫秒。

高级用法：先冻结，然后在解冻前移除分支。Data 计时停止，尽管冻结的 DOM 仍然可见。Inspector 报告 Source 不存在。按钮不再找到已移除的 Source 分支，因此需要重新加载来重置此试验。使用 Data 计数作为清理证据，而不是旧像素是否仍然可见。

## 跨阶段的相同示例

b08 引入了冻结的可视分支。本课通过显式生命周期观察重新访问它。 `_timing` 拥有重复的控制器调度和取消，如 e13 中所示：无页面计时器句柄或 `clearInterval` 不需要。Source/DOM 查询是诊断性的；它不引入另一个状态系统。

## 限制和下一步

冻结延迟结构投影和插入/重建工作；现有节点仍然跟随 Data。移除分支与隐藏分支不同。此页使用命名 Logic；未发明新的生命周期钩子或计时器实现。完整页面处置也会结束其提供者。冻结时的晚期启动和插入是高级合约情况，不是基本追踪所需的额外步骤。

继续使用 [c16 · 属性投影](03-attribute_projection.md)。另请参阅 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080) 提供完整的合约。

**示例数据:** `02-lifecycle_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

</details>

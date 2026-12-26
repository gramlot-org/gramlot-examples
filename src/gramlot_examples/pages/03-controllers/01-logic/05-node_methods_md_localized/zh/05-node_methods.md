# 在 Source 节点上调用方法

**尝试一下:** 尝试 SET、PUT 和 FIRE，并将值与通知计数器进行比较。GET 读取存储的值，包括静默 PUT。

按钮以不同的方式读取和更改数据。您将学习通知写入、静默写入、读取和触发事件之间的区别。

**用途:** Source、Data 和本地节点方法。

<details>
<summary>更多细节</summary>

**目标:** 区分通知写入、静默写入、读取和触发事件。

**上课前:** [b01 · 指针](../../02-binding/01-paths_and_updates/01-pointers.md), [c02 · 控制器](02-controller.md), [c04 · 内联表达式](04-inline_expressions.md).

## 阅读页面

操作调用其 Source 节点的方法： `SET` 写入并通知， `GET` 读取， `PUT` 静默写入， `FIRE` 即使对于相同的触发值也进行通知，之后静默重置。 `FIRE_AFTER` 在毫秒内安排触发，属于节点的生命周期。

通知计数器是以下对象的观察者： `.value`; `.read` 仅是由 GET 值制作的显示快照。

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建。绑定、操作和任何逻辑在浏览器中执行；Python 中包含 JavaScript 的字符串不由 Python 执行。

## 尝试并预测结果

1. 从值 0 和通知计数 0 开始。单击 PUT：显示的值保持为 0。
2. 单击 GET 值：其快照显示 10。单击 SET：它读取 10，写入 11，显示的值变为 11；通知变为 1。
3. 两次触发“现在”：ping 次数增加两次。 FIRE_AFTER 约一秒后报告“稍后”。

## 更改它并自检

重新加载并单击 PUT 两次，然后 GET 值，然后 SET。

**答案:** 快照 20，然后显示的值 21 和一个通知。静默写入即使在订阅的显示尚未被通知的情况下也会改变数据。

## 限制和下一步

PUT 不是第二个状态存储，也不意味着写入失败。当其他视图必须立即更新时，不要使用它。延迟的触发在其拥有的节点被移除时会被取消。

继续 [c06 · 按钮控制器](../02-actions/01-button_controller.md)。另见 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) 说明完整的协议。

**示例数据:** `05-node_methods_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认值初始化 UI 状态；绑定处理后续编辑。

</details>

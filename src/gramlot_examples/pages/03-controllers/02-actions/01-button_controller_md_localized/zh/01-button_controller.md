# 从按钮运行控制器

**试试看:** 正常按下第一个按钮,然后按住 Shift 或 Alt。它的嵌套控制器接收点击次数和修饰符;其他按钮触发数据路径。

按钮内的控制器在点击时运行。您将学习按钮如何向操作供应点击参数,包括修饰键。

**用途:** 数据绑定和本地按钮控制器。

<details>
<summary>更多详情</summary>

**目标:** 使用一个声明的按钮机制并检查其点击参数。

**本课程前置内容:** [c02 · 控制器](../01-logic/02-controller.md), [c05 · 节点方法](../01-logic/05-node_methods.md).

## 阅读页面

第一个按钮有一个嵌套控制器;其他按钮使用 `fire` 或 `fire_<name>`。机制优先级不是选择:在一个按钮上组合机制是错误的。一个机制使其成为非提交按钮。

```python
button = nested.button("Press me, also with Shift or Alt", id="press")
button.dataController("this.SET('.clicks', button_counter)")
```

此简化摘录重点关注计数器;提供的页面也会写入修饰键。 `button_counter`、修饰符布尔值和 `_evt` 由 Gramlot 供应。

Python 在服务器上构建 Source;其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建它。绑定、操作和任何逻辑在浏览器中执行;Python 包含的 JavaScript 字符串不由 Python 执行。

## 试试看并预测结果

1. 使用 Shift 点击第一个按钮:计数器为 1,键为 Shift。
2. 使用 Alt 点击保存:结果显示"已用 Alt 触发"。
3. 点击保存并关闭,不使用修饰符:日志按声明顺序接收"save, close"。

## 更改它并自己检查

在没有修饰符的情况下向第一个按钮再添加一次点击。

**答案:** 计数器为 2,键变为无。您没有编写计数器递增例程或自己从浏览器事件中提取修饰符。

## 跨阶段的相同示例

在后面的 **0.2.14** [c11 · 点击时调用](../../04-rpc/01-server_calls/03-call_on_click.md)中,相同的嵌套按钮模式使用 `dataRpc` 进行服务器调用。框架供应调度、响应/错误处理和结果放置,因此点击控制器不必自己协调请求。两个阶段都保持明确;本地操作不会突然暗示服务器持久性。

## 限制和下一步

计数器属于按钮，重建该节点后仍会保留；新创建的按钮则具有不同的标识。不要将 `action` 添加到现有的嵌套控制器按钮上。

继续进行 [c07 · 事件](../03-events/01-events.md)。另请参阅 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) 解释了完整的合约。

**示例数据:** `01-button_controller_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

</details>

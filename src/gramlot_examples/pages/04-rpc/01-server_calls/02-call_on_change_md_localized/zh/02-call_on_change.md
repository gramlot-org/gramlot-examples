# 值更改时调用服务器

**试试这个:** 快速多次更改数量。暂停键入后请求开始；比较状态和返回的报价。

字段在值更改时请求结果。您将了解延迟如何分组相邻编辑，以及页面如何区分待处理请求和最后收到的结果。

**用途:** 数据绑定和延迟响应式 `dataRpc` 调用。

<details>
<summary>更多详情</summary>

**目标:** 对端点调用进行防抖并区分待处理值和已收到值。

**上节课前提:** [c02 · 控制器](../../03-controllers/01-logic/02-controller.md), [c09 · 端点](01-endpoint.md).

## 阅读页面

该 `quote` 端点在数量低于 10 时每件收费 10，从 10 开始每件收费 8。 `quantity="^.quantity"` 触发调用； `_delay=500` 等待暂停。 `_onCalling` 发送前写入状态， `_onResult` 写入后 `.total`.

```python
pane.dataRpc("quote", result_path=".total", quantity="^.quantity", _delay=500, _init=True,
             _onCalling="this.SET('.status', 'Asking the server for ' + quantity)",
             _onResult="this.SET('.status', 'Answered ' + result + ' for ' + quantity)")
```

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建。Endpoint/fragment 方法也在那里执行；绑定和任何 Logic 在浏览器中执行。Worker 不是私有服务器。

## 试试并预测结果

1. 等待“已回复 10 个数量为 1”。
2. 将数量替换为 12，然后停止键入。暂停和响应后预期总计 96 和“已回复 96 个数量为 12”。
3. 在 HTTP 检查 `quote` 调用；500 毫秒安静窗口内的多个编辑会合并，但间距更远的编辑可以分别调用。

## 更改并自行检查

分别尝试数量 9 和 10，等待每个答案。

**答案:** 总计 90 和 80。端点的阈值而非客户端显示技巧改变了单价。缓慢的网络可以使提问状态更容易看到。

## 跨阶段的相同示例

c02 用于 `_delay` 本地搜索状态效果。c10 重用该声明进行服务器计算；无需额外的应用计时器、获取调用或单独的结果到数据写入。端点计算保持为服务器代码。

## 限制和下一步

防抖不能保证所有键入模式只发出一个请求。 `_delay` 替换已计划的调用，不是正在进行的调用：一次最多一个调用进行中，其答案始终被写入，第一个在进行中触发的触发等待其参数并在答案到达时发送，稍后的触发在等待时不执行任何操作。一个结果 `false` 来自 `_onCalling` 不进行任何调用。此处的回调是内联的，需要允许的 CSP 配置文件。

继续 [c11 · 点击时调用](03-call_on_click.md)。请参阅 [服务器调用指南](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) 说明完整的契约。

**示例数据:** `02-call_on_change_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

</details>

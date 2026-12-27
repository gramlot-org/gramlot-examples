# 定义并调用服务器端点

**尝试一下:** 页面在启动时发送价格和增值税税率。服务器返回总金额，该金额通过数据绑定显示在下方。

端点接收参数并返回一个在页面中显示的值。你将学到如何 `dataRpc` 将结果放入数据中，而无需自己编写请求和响应处理代码。

**使用:** 数据绑定和 `dataRpc`。主机运行端点：Python、Node/Bun 或独立 Worker。

<details>
<summary>更多细节</summary>

**目标:** 跟踪一个从参数到数据的声明式端点调用。

**本课之前:** [c01 · 公式](../../03-controllers/01-logic/01-formula.md), [c08 · 端到端故事](../../03-controllers/04-complete_examples/01-end_to_end.md).

## 阅读页面

端点计算一个 **值**, 而不是源。Python 标记 `with_vat` 使用 `@endpoint`；JavaScript 调用 `Page.registerEndpoint('with_vat')`. `dataRpc` 提供调用和结果位置。

```python
pane.dataRpc("with_vat", result_path=".gross", price="=.price", rate="=.rate", _init=True)
```

`=` 读取初始调用的值，但不将其作为触发器。 `_init` 在初始数据和默认值安装后运行。Python 接收关键字参数并为 `**kwargs` 声明附加的自创参数；JS 接收一个对象。每个服务器调用创建一个新页面，因此其字段不是会话存储。

两个副本都使用 `floor(x + 0.5) / 100`将总额向上舍入到美分。Python 的 `round` 舍入到偶数，而 `Math.round` 向上舍入，所以对于价格 0.5 和税率 1，Python 的 `round` 给出 0.5，而 `Math.round` 给出 0.51。

Python 在服务器上构建源；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建。端点/片段方法也在那里执行；绑定和任何逻辑在浏览器中执行。Worker 不是私有服务器。

## 尝试并预测结果

1. 预期价格 12.5、增值税税率 22，以及响应后，总额 15.25。
2. 在 HTTP 环境中，使用 `name: "with_vat"`过滤网络请求中的 RPC 封装；bootstrap/main 是单独的调用。在独立模式中，这使用 Worker 消息，而不是 HTTP。

## 更改并检查

更改 `invoice.price` 为 20 在 `01-endpoint_data.tytx` 并重新加载。

**答案:** 总额 24.4，来自 `floor(20 * 122 + 0.5) / 100`. `result_path` 将值导入数据；现有的 `^.gross` 显示随后无需单独的响应至 DOM 处理程序即可进行。

## 跨阶段的相同示例

重新审视 c01 的计算总额。那里浏览器拥有公式；这里页面端点拥有它，而 `dataRpc` 声明传输/结果处理。这添加了服务器边界，因此不声称总行数比本地公式少。简化是从应用程序中删除请求封装和结果路由代码。

## 限制和下一步

本课程发送一个初始调用；它没有实时价格控制或持久化。增值税是百分比，不同于 c01 的分数比率。不要从端点推断登录或数据库集成。

继续 [c10 · 更改时调用](02-call_on_change.md)。参见 [服务器调用指南](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) 解释了完整的合同。

**示例数据:** `01-endpoint_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

</details>

# 从按钮调用服务器

**试试看:** 保留不可用的项目，然后尝试受保护的操作。错误消息区分应用程序错误和缺少身份验证。

按钮调用端点并显示错误。你可以了解应用程序失败与拒绝请求的区别；两者都保留之前的结果。后续 **0.2.15** 部分比较受保护的 Source 与仅隐藏的内容。此库演示匿名拒绝；Kajenn 指南涵盖身份验证访问。

**使用:** 按钮触发 `dataRpc` 和端点授权 (0.2.14)；Source 授权在后续部分 (0.2.15)。

<details>
<summary>更多详情</summary>

**目标:** 在同一按钮模式上比较应用程序失败和默认拒绝授权。

**本课之前:** [c06 · 按钮控制器](../../03-controllers/02-actions/01-button_controller.md), [c09 · 端点](01-endpoint.md), [c10 · 更改时调用](02-call_on_change.md).

## 阅读页面

一个嵌套的 `dataRpc` 是按钮的点击机制。Reserve 故意引发；Cancel 受以下保护 `auth="admin"`. `_onError` 将错误代码/消息写入 Data。失败的调用不会覆盖 `.reserved`.

```python
reserve.dataRpc("reserve", result_path=".reserved", item="=.item", _onError=SHOW_ERROR)
```

`error.remoteName` 是服务器引发的异常的类名： `OutOfStock` 在两个副本中。页面显示 `error.code` 和 `error.message`.

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建。端点/片段方法也在那里执行；绑定和任何 Logic 在浏览器中执行。Worker 不是私有服务器。

## 试试看并预测结果

1. 保留 Lamp：期望 `application_error: Lamp is out of stock`；Reserved 保持空白。
2. 在普通匿名库中取消：期望 `not_authenticated`；Reserved 保持空白且受保护的方法不会运行。

## 更改并检查

添加 `stock.reserved` 值为 `"unchanged"` 至 `03-call_on_click_data.tytx` 并重复两个失败。

**答案:** 现有值保持不变；失败的调用不是成功的 null/false 结果。错误显示改为改变。

## 跨阶段的相同示例

c06 在按钮中嵌套了本地控制器。此 0.2.14 阶段嵌套 `dataRpc` 代替：分发和结果/错误管道属于提供者。你不需要编写本地控制器仅用于构造 HTTP 请求。

在 0.2.14 端点阶段结束时，返回 [c08 · 端到端故事](../../03-controllers/04-complete_examples/01-end_to_end.md) 了解其单独标记的报价/结果/错误扩展，然后继续下文。

## 后续阶段：Source 授权 (0.2.15)

保留上面的 0.2.14 端点试验。添加的部分在同一页面上演示了后续功能： `auth="admin"` 当环境没有授权身份时，从返回的 Source 中移除受保护的段落。隐藏的段落保留在 Source 和 DOM 中， `hidden=True`.

在常用 FileServer 上，检查主 Source 响应和 DOM。预期没有 `protected-source` 节点和没有“Source-auth 标记”；预期 `hidden-source` 存在，尽管不可见。练习：在你的可编辑副本中仅移除受保护段落的 `auth` 属性。 **答案:** 现在已交付且可见。恢复试验后的规则。隐藏节点不保护其内容。

身份验证允许/拒绝和后续匿名请求属于 [Kajenn 身份验证演练](https://gramlot-py-server.readthedocs.io/en/latest/505-kajenn.html#gp-505-030), 使用其现有站点身份集成。演练检查匿名、拒绝、允许和再次匿名请求；公共库不实现登录系统。

## 限制和下一步

身份感知适配器可根据用户的标签产生不同的身份验证结果。此页面演示默认拒绝，不是登录或身份验证允许/拒绝矩阵。单独标记的 0.2.15 部分演示 Source 省略；端点按钮保持较早的 0.2.14 步骤。没有 `_onError`，失败到达控制台。

继续 [c12 · Remote](../02-remote_data/01-remote.md)。请参阅 [服务器调用指南](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) 解释完整契约。

**示例数据:** `03-call_on_click_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认初始化 UI 状态；绑定处理后续编辑。

</details>

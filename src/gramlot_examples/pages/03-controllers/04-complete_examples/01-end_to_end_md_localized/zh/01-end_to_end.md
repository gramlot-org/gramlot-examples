# 已连接页面

**试试这个:** 更改数量和选项，然后请求报价。本地总计立即跟随编辑；最后的服务器报价保持可见，直到下一次成功请求。

一个小订单表单结合了字段、总计和 SVG 预览。开始于 **0.2.0 本地部分**, 其中绑定和控制器更新页面。

在 **端点** 和 **点击时调用**, 返回到 **0.2.14 报价部分**. 它仅在您请求报价时发送相同的输入；失败的请求保留先前的报价。

**使用:** 本地绑定和控制器优先；端点调用及 `dataRpc` 稍后。模块布局来自 0.2.5。无订单持久化。

<details>
<summary>更多详情</summary>

**目标:** 先解释本地页面，然后重新访问相同的输入以请求服务器结果并处理其失败。

**课程前提:** [b03 · 设置器和默认值](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b05 · 复选框和单选按钮](../../02-binding/02-editing/02-checkbox_radio.md), [b07 · 绑定 SVG](../../02-binding/03-presentation/02-bound_svg.md), [b08 · 冻结](../../02-binding/01-paths_and_updates/04-freeze.md), [c01 · 公式](../01-logic/01-formula.md), [c03 · 命名逻辑](../01-logic/03-named_logic.md), [c06 · 按钮控制器](../02-actions/01-button_controller.md)。这些先决条件支持本地阶段。仅在 [c09 · 端点](../../04-rpc/01-server_calls/01-endpoint.md) 和 [c11 · 点击时调用](../../04-rpc/01-server_calls/03-call_on_click.md).

## 后返回 0.2.14 部分。阅读页面

这是 **本地 0.2.0 故事**, 具有维护的 0.2.5 Logic 模块排列。示例伴侣初始化标题、单选标志和礼物选择；默认值初始化数量和实时编辑。公式导出总计/半径和命名 `paint` 控制器选择颜色。Press 按钮处理其事件，而命令栏处理冻结和解冻；Logic 通过其 `later` 找到 `notes` 节点 `nodeId` 与 `gramlot.src.builder.nodeById`.

```python
pane.dataFormula(".total", "quantity * (large ? 3 : 1) + (gift ? 5 : 0)",
                 quantity="^.quantity", large="^.size.large", gift="^.gift", _init=True)
```

标题来自 `01-end_to_end_data.tytx` 在渲染前。它不会通过网络迟到到达。SVG 和冻结部分是可选的本地深度：后续服务器请求都不需要。在第一遍中留下单独标记的报价部分；它在启动或字段更改时不发送请求。

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建它。绑定、操作和任何 Logic 在浏览器中执行；包含 JavaScript 的 Python 字符串不由 Python 执行。阅读库的 **logic.js** 选项卡（Logic 类来自 `01-end_to_end.js`）位于 Python 源代码旁边。

## 尝试并预测结果

第一遍：核心 0.2.0，仅使用本地部分。

1. 最初期望"页面的故事"，数量 2，小号，无礼物，总计 2，半径 28。
2. 选择大号，然后礼物包装：总计变为 11，半径 64，由于总计大于 10，油漆使圆变红。
3. 按住 Shift 按下：显示"按下 1 次"和"with Shift"。冻结、移除一个笔记，然后解冻：列表从两个可见笔记变为解冻时的一个。

## 更改并自检

重新加载并将数量更改为 3，离开字段，同时保持选中小号和无礼物。

**答案:** 总计 3，半径 32。然后选择大号：总计 9，半径 56。解释链式 input → Data → formula → SVG pointer；不存在显式 circle-update 例程。

## 在 c09/c11 后返回：0.2.14 服务器步骤

在此试验前重新加载。第一阶段保持如上：相同表单拥有 quantity、size 和 gift，本地公式仍驱动 total/radius/color。新部分声明一个按钮和一个单独的结果/错误显示：

```python
quotes.button("Request quote", type="button", id="request-quote").dataRpc(
    "quote", result_path=".quote", quantity="=.quantity",
    large="=.size.large", gift="=.gift",
    _onResult="this.SET('.quote_error', null)",
    _onError="this.SET('.quote_error', error.code + ': ' + error.message)")
```

`quote` 是 Page 上的端点方法，而非浏览器 Logic 上的方法。Python 使用
`@endpoint`；JS 使用 `Page.registerEndpoint('quote')`。它拒绝 null 或小于 1 的 quantity，然后返回一个数字。主机执行此方法（在独立 JS 环境中，Worker 是该主机）。它不保存订单。

该 `=` 参数在按钮请求报价时读取。它们不会在编辑时触发请求，也不是初始值的冻结副本。 `result_path`
写入 `.quote`；显示跟随 `^.quote`。成功响应通过 `_onResult`清除前一个错误。失败写入 `.quote_error` 通过
`_onError` ，并保持最后一次成功报价不变。 **服务器报价是快照，不是对当前编辑字段的实时承诺.**

### 预测、请求、失败和恢复

1. 重新加载后，本地总计为 2，服务器报价/请求错误为空。
   无 `quote` 端点调用已运行。
2. 请求报价：期望 2。选择大号和礼物包装：本地总计变为 11，
   但服务器报价保持 2。再次请求：它变为 11。
3. 将数量设置为 0，离开字段并请求：本地总计为 5，服务器
   显示 `application_error: Choose at least one item`，其最后报价
   保持 11。清除数量也发送 null，此端点拒绝。
4. 将数量设置为 3，离开字段并请求：期望报价 14 和空
   错误。现有 SVG 和本地控件在整个过程中继续工作。

如果检查网络流量，仅计数 `contentType: data`, `name: quote`： 初始 Source 加载是一个不同的调用。在 Worker 环境中，请求 使用其传输方式，不一定是 HTTP。

### 独立源变更练习

添加固定配送费 4 到 **端点返回的数字**:

```python
return quantity * (3 if large else 1) + (5 if gift else 0) + 4
```

在 JS 等效代码中，添加 `+ 4` 到 `quote`的返回表达式。保持本地 公式、请求声明和绑定的显示不变。重新加载，在数量 2 时选择大号和礼品包装，然后请求。

**答案:** 本地总计保持 11；服务器报价变为 15。不需要新的事件监听器、 请求序列化或结果复制控制器。数量 0 仍被拒绝并保留 15。练习后恢复原始端点。 两个计算被意图保留以比较客户端预览和 主机结果，不作为共享的生产定价实施提供。

## 同一示例跨阶段

| 阶段 | 运行内容 | 学习者编写的内容 |
| --- | --- | --- |
| 0.2.0 本地故事 | 浏览器绑定、公式、命名的绘制/按钮逻辑 | 一个本地计算；指针在文本和 SVG 中重用它。在此阶段不存在服务器报价。 |
| 0.2.5 维护的模块布局 | 命名的浏览器逻辑在 Python Page 旁边 | 两个语言页面的共享逻辑模块；这改变了组织结构，而不是之前的本地结果。 |
| 0.2.14 扩展 | 新按钮运行时的 Page 端点 | 端点规则、 `dataRpc`、结果指针和小错误/成功回调。Gramlot 拥有传输和结果分配。 |

保留之前的阶段使添加的责任变得可见。后期 页面具有更多总代码，因为它做得更多；简化在于调用 主机不需要应用程序请求管道或手动同步 结果显示。端点不替换完全足够的本地 公式，仅仅为了使示例更短。

在 **0.2.16**, 比较 [c12 · 远程](../../04-rpc/02-remote_data/01-remote.md)
当主机必须构造 Source 片段时，或 [c14 · 数据远程](../../04-rpc/02-remote_data/03-data_remote.md)
当应读取数据值时应延迟加载。此显式报价操作需要 现在一个值，所以它使用 `dataRpc`；页面不组合所有三个机制。

## 限制和下一步

这是一个算术教学示例，不是持久化、库存预留或生产订单流程。服务器页面对每个请求都是全新的；请求参数携带值，浏览器数据保存返回的快照。c08中没有远程源或延迟解析器。内联公式/回调需要指定的CSP配置文件。关闭/释放会释放提供者/监听器；本课程不涵盖所有时序、传输或生命周期边界情况。

在 **首次本地传递**, 继续进行 [c15 · 生命周期](../03-events/02-lifecycle.md)，然后在c09–c11之前进行投影和数据交换。返回 **0.2.14扩展**, 后，继续进行c11单独标记的0.2.15源身份验证部分，然后进行0.2.16中的c12–c14。
[数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080)
提供完整合约。不要安装旧软件包来执行这些阶段。

**示例数据:** `01-end_to_end_data.tytx` 在Python和JavaScript中提供初始包。接口默认值初始化UI状态；绑定处理后续编辑。

</details>

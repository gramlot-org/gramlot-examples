# 带图标的卡片

**试试这个** — 用 × 移除中间的卡片。检查第一个和最后一个卡片保持它们的标题和图标。

三张卡片，每张都有一个 SVG 图标。你将学习如何组合文本和绘图。× 按钮添加了后续步骤：从 Source 移除卡片也会将其从屏幕上移除。在 **事件**.

**使用** — Source、HTML、SVG 和浏览器点击处理程序。

<details>
<summary>更多细节</summary>

**目标:** 移除 Source 分支并让 Gramlot 移除对应的 DOM。

**本课之前:** [e09 · SVG 组合](../03-svg/02-svg_composition.md), [c07 · 事件](../../03-controllers/03-events/01-events.md). 

## 阅读页面

每个 × 按钮是其卡片的直接子元素。在点击处理程序中， `this.parentNode` 是卡片的 Source 节点。调用 `card.parentBag.popNode(card.label)` 移除该卡片及其 SVG，无论组被挂载在哪里。

标签 `structure`, `drawing` 和 `reading` 在同一个 Source Bag 中标识兄弟节点。 `nodeId` 跨页面标识 Source 节点。HTML `id` 标识 DOM 元素。

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 中或独立 Worker 中构建。绑定、操作和任何 Logic 在浏览器中执行；包含 JavaScript 的 Python 字符串不由 Python 执行。

## 试试看并预测结果

1. 点击 Drawing 上的 ×。恰好那张卡片消失，其他两张保留。
2. 移除其他卡片，然后重新加载：所有三张都返回，因为主机再次构建初始 Source。

## 改变它并自己检查

添加第四个元组到 `CARDS` 和 `icon`中的匹配分支。给元组一个新的 Source 标签，然后重新加载并移除它。

**答案:** 出现四张卡片，移除仍然针对一个标签。重用另一张卡片的标签不会给它一个独立的稳定身份。

## 跨阶段的相同示例

在后续绑定阶段，b08 和 c08 将相关的 Source 操作包装在命名 Logic 中，并将它们与 Data 结合。对于仅改变几何/文本的值，b07 用指针替换重复的 Source 写入；移除结构仍然使用 Source 操作。

## 限制和下一步

更改是本地的，不会持久化或同步到服务器。卡片仅用 Source；按钮声明是后续内联行为层。这里安装的伴随 Logic 是空的。

继续 [e11 · 静态报告](02-static_report.md)。参见 [创作参考](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) 解释完整的契约。

</details>

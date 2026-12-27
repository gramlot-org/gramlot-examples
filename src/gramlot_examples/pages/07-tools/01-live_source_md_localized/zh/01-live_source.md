# 实时 Source 游乐场

**试试看** — 添加列表项、更改标题并移除动画。观察 Source 树和渲染页面如何一起变化。

一个用于添加、移除和更改运行中页面各部分的游乐场，包括一个小型 SVG 动画。你将学习 Source 变化如何影响屏幕，以及带有 `_timing` 的控制器如何驱动在其部分停止的动画。在 **事件** 和 **生命周期**.

**之后尝试此操作。使用** — 实时 Source、菜单操作和具有共享浏览器逻辑的定时控制器。无数据绑定。

<details>
<summary>更多细节</summary>

**目标:** 将实时 Source 变化与数据响应性分离，让控制器拥有一个计时器。

**本课程之前:** [e10 · 带图标的卡片](../00-html_svg/04-page_composition/01-cards_with_icons.md), [c07 · 事件](../03-controllers/03-events/01-events.md). 

## 阅读页面

在 Python 和 JavaScript 中，每个菜单操作直接接收其目标 Source 节点。例如， `items` 识别此课程实例中的列表。 `this.builder.wrapSource(items).li(...)` 添加一个子元素。列表的 Bag， `items.value`，支持 `popNode` 和 `clear`。其他操作使用 `setValue`更新标题，使用 `setAttr` 更改圆形，并从其父 Bag 移除动画部分。

该 `animate` 控制器和 SVG 场景共享一个父部分。控制器在该部分的 Source Bag 中找到 `scene.ball` 并每 50 毫秒更新其 `cx` 一次。移除该部分将处置控制器及其计时器。Python 和 JavaScript 共享相同的浏览器逻辑。

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 中或在独立 Worker 中构建它。绑定、操作和任何逻辑在浏览器中执行；包含 JavaScript 的 Python 字符串不由 Python 执行。

## 尝试并预测结果

1. 从两个列表项开始。添加一个：期望三个。删除最后一个：期望两个。清空列表：期望零个。
2. 更改标题：它变为"Source 活跃了！"。在球移动时更改其颜色。
3. 移除动画：整个动画部分消失，其控制器随之停止。重新加载可恢复原始列表和动画。

## 更改并自检

更改 `_timing` 控制器的 `animate` 从 0.05 秒更改为 0.1 秒。

**答案:** 更新发生的频率大约是原来的一半；位置仍取决于经过的时间，所以动作变得不太流畅，而不是半速。移除该部分仍会停止计时器，无需清理代码。

## 整个阶段的相同示例

在 **0.2.0**, [b07 · 绑定 SVG](../02-binding/03-presentation/02-bound_svg.md) 中，几何体跟随数据（`r="^.radius"`），而 c02 为控制器提供声明式计时。本课程已使用 `_timing` 用于重复任务：提供者拥有计时器及其清理，因此页面没有计时器、设置或清理代码。动画仍然写入 Source 属性；这不是绑定。

## 限制和下一步

此高级桥接使用 `_timing` 控制器和内联操作，因此它不是纯粹的 0.1.x 可执行快照，内联操作需要宽松的 CSP 配置文件。不存在 Data 持久化或服务器同步。

继续学习 [b01 · 指针](../02-binding/01-paths_and_updates/01-pointers.md)。见 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) 说明完整的契约。

</details>

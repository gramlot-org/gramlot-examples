# 由Data驱动的完整页面

**尝试这个:** 编辑页面的绑定控件，并跟踪完整页面中重复的值。将此实时版本与早前的静态页面进行比较。

来自以下位置的事件页面 **一个完整的页面** 现在由共享Data驱动。更改一个值，观察它在多个位置更新。您将学习如何在保留页面结构的同时使现有页面具有交互性。

**使用:** Source、Data、指针和原生绑定。无端点调用。

<details>
<summary>更多详情</summary>

**目标:** 重新访问由共享Data驱动多个目标的事件页面。

**此课程之前:** [e12 · 完整页面](../00-html_svg/04-page_composition/03-complete_page.md), [b05 · 复选框和单选按钮](02-editing/02-checkbox_radio.md), [b06 · 样式和可见性](03-presentation/01-style_and_visibility.md), [b10 · 带绑定的SVG形状](03-presentation/03-svg_shapes.md).

## 阅读页面

该 `event` Data记录驱动标题、演讲者可见性、地图选择和常见问题解答。 `html_main`，存储在 `main_content`，是HTML地标。

```python
header.h1("^.title", id="title")
header.textbox(lbl="Event title", value="^.title", live=True, id="title-field")
# In the hero:
hero.p("^.title")
```

一个演讲者标志控制日程行和演讲者卡片。联合会议没有可见性指针，保持可见。单选布尔值控制地图圆环；两个常见问题解答披露都绑定 `open` 到一个标志。

Python在服务器上构建Source；其JavaScript对应物在Node/Bun或独立Worker中构建。绑定、操作和任何Logic在浏览器中执行；Python中包含JavaScript的字符串不由Python执行。

## 尝试它并预测结果

1. 编辑事件标题：标题和英雄文本一起改变。
2. 取消选中Theo的会议：他的独有行和卡片变为不可见，同时保留空间；联合会议保持可见。
3. 选择大厅：其圆环出现，工作室的消失。勾选打开所有答案：两个常见问题解答打开。

## 更改它并自己检查

在 `04-complete_page_data.tytx`中，更改 `event.title` 并设置 `event.show.theo` 为false。

**回答:** 两个标题目标获得新值，两个Theo目标开始不可见。您为每个概念更改一次初始Data，而不是每个受影响的Source节点。

## 跨阶段的相同示例

**早期e12:** 日程、卡片和常见问题解答是静态的，地图没有选择。

**后来0.2.0:** `visible="^.show.theo"` 可以为两个Theo目标重用； `open="^.faq_open"` 控制两个答案。一组声明性指针替代了单独的按目标更新例程。标题在英雄中被刻意重用，其早期的静态描述有所不同。该页面还省略了早期的亮点部分：这是一个教学变体，而非像素完全相同的重写。

## 限制和下一步

该地图没有路由服务。手动切换原生披露不声明为写回到 `.faq_open`；共享复选框是状态控制演示。不执行任何服务器保存或预订。

继续使用 [c01 · Formula](../03-controllers/01-logic/01-formula.md)。另请参阅 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) 解释了完整的契约。

**示例数据:** `04-complete_page_data.tytx` 在Python和JavaScript中提供初始Bag。接口默认值初始化UI状态；绑定处理后续编辑。

</details>

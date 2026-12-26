# 切换记录

**试试看:** 选择Ada，编辑她的名字，然后选择Alan并返回。一张卡片跟随选定的数据路径；每条记录保持其自己的值。

一张卡片可以显示不同的记录。改变它的Data上下文，观察所有字段一起切换：你会了解一个变量 `datapath` 如何避免重建卡片。

**使用:** Source、Data、指针和原生绑定。无端点调用。

<details>
<summary>更多细节</summary>

**目标:** 通过改变其Data上下文来重新指向整张卡片。

**本课之前:** [b01 · 指针](01-pointers.md), [b04 · 原生编辑](../02-editing/01-native_editing.md).

## 阅读页面

该 `filteringSelect` 存储一个 **路径字符串**, 例如 `people.alan`，在 `current`中。卡片的 `datapath="^current"` 跟随该选择；所有 `.name`, `.field` 和 `.born` 引用在选定的记录内解析。

```python
card = pane.article(datapath="^current", class_="card stack")
card.h2("^.name", id="name")
card.textbox(lbl="Edit the name of this record", value="^.name", id="name-field")
```

记录以嵌套Bag的形式从 `02-variable_datapath_data.tytx`加载。该 `filteringSelect` 使用 `default="people.ada"` 作为其初始上下文。

Python在服务器上构建Source；其JavaScript对应版本在Node/Bun或独立Worker中构建它。绑定、操作和任何Logic在浏览器中执行；包含JavaScript的Python字符串不被Python执行。

## 试试并预测结果

1. 从Ada Lovelace、Mathematics、1815开始。
2. 选择Alan，编辑他的名字为“A. M. Turing”，然后离开字段。
3. 选择Grace，然后再选择Alan：他编辑的名字保留；Grace的记录未改变。

## 改变它并自查

在 `people` 下添加一个人，包含 `name`, `field` 和 `born`。将匹配的路径和标题添加到 `values`，重新加载并选择它们。

**答案:** 选择器将新路径写入 `current` 同一张卡片显示新记录。三个显示或编辑字段不需要单独的处理程序。

## 跨阶段的相同示例

与b01的固定上下文相比，一个变量 `datapath` 将相同的声明一起重新指向。在后来的0.2.16 c13课程中，这种相同的技术选择产品，而远程规则仅依赖其类别。

## 限制和下一步

选定的值必须是Data路径，而不是记录对象。重新加载重建初始记录；本地编辑不是持久化的。空/null上下文是高级引用情况，不是新的记录编辑器。

继续 [b03 · 设置器和默认值](03-setters_and_defaults.md)。该 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) 解释完整合同。

**示例数据:** `02-variable_datapath_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态;绑定处理后续编辑。

</details>

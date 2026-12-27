# 默认值和设置器

**试试看:** 比较下面初始化的值。默认值填充缺失的值；dataSetter 显式写入，然后从 Source 中移除。本课程刻意演示这种区别。

字段以设置器和默认值提供的值开始。你将学习这些值何时被应用，以及为什么现有的零值与缺失值不同。

**用途:** Source、Data、指针和原生绑定。无端点调用。

<details>
<summary>更多细节</summary>

**目标:** 预测初始化顺序，区分不存在的值和零。

**学习本课前:** [b01 · 指针](01-pointers.md).

## 阅读页面

设置器在首次渲染前运行，在 Source 顺序中父级在子级之前。后面的 `.customer` 设置器胜出，所以首次显示是 Grace Hopper。嵌套的 shipping 字典提供 London。

```python
form.numberTextBox(lbl="Quantity (default 1)", value="^.quantity", default=1, id="quantity")
form.textbox(lbl="Note (default_value wins over default)", value="^.note", default_value="No note", default="Never used", id="note")
```

`default_value` 胜过 `default`；默认值填充 null/缺失路径，不 `0`, `False` 或 `""`. `attr_currency="EUR"` 在价格 Data 节点上设置元数据； `^.price?currency` 读取它。

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建它。绑定、操作和任何逻辑在浏览器中执行；Python 中包含 JavaScript 的字符串不由 Python 执行。

## 试试并预测结果

1. 编辑前，预测 Customer = Grace Hopper、Quantity = 1、Note = No note、Price = 12.5、Currency = EUR 和 City = London。
2. 在表单下方找到后面的设置器：视觉位置不会延迟初始化。

## 更改并检查自己

仅移除后面的 `.customer` 设置器并添加 `pane.dataSetter(".quantity", 0)`.

**答案:** 重新加载后 Customer 是 Ada Lovelace，Quantity 是 0。之前的 customer 设置器现在胜出；quantity 默认值无法覆盖真实的零。

## 限制和下一步

这些是构建时默认值，不是记录/新记录默认值或用户清空控件时的自动补充。目标路径是裸 Data 路径，不是 `^` 指针或 `?attr` 目的地。

继续 [b04 · 原生编辑](../02-editing/01-native_editing.md)。另请参阅 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-045) 解释完整的合约。

</details>

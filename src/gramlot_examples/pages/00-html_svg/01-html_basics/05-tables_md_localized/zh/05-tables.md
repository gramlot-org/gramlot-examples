# 带标题和合计的表格

**试试看:** 检查行合计和最终合计。在你自己的副本中，向 ROWS 添加一个区域：循环和计算会自动包含它。

带有标题、行和合计的表格。你将学习如何将小数据集转变为可读表格，而无需重复行声明。

**用途:** Source 和原生 HTML/SVG。无数据绑定。

<details>
<summary>更多详情</summary>

**目标:** 从一个固定数据集派生行和合计。

**本课前置内容:** [e03 · 列表](03-lists.md). 

## 阅读页面

`ROWS` 包含 North（12、8）、South（9、11）和 West（15、6）。 `thead`, `tbody` 和 `tfoot` 给出表格结构； `scope` 标识行标题和列标题。Python 先计算 `q1 + q2` ，再写入各个单元格。

```python
for value in (q1, q2, q1 + q2):
    row.td(str(value))
```

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建它。绑定、操作和任何逻辑在浏览器中执行；包含 JavaScript 的 Python 字符串不由 Python 执行。

## 试试看并预测结果

1. 检查行合计：20、20 和 21。
2. 检查页脚：Q1 = 36、Q2 = 25、合计 = 61。解释为什么两个合计使用相同的元组。

## 修改并自我检查

添加 `("East", 2, 3)` 到 `ROWS` 并重新加载。

**答案:** 新行合计 5；页脚变为 38、28 和 66。无需编辑任何单元格特定的算术，因为循环和求和读取扩展后的数据集。

## 跨阶段的相同示例

在后来的 0.2.0 c01 课程中，相同的计算合计概念变成 `dataFormula`：输入改变 Data，框架安排重新计算。旧的静态计算对固定报告仍然有效。

## 限制和下一步

合计在构建的 Source 中是固定的。编辑常量需要重建/重新加载；它不建立实时公式。

继续 [e06 · 表单](../02-native_controls/01-forms.md)。见 [创作参考](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) 解释完整合同。

</details>

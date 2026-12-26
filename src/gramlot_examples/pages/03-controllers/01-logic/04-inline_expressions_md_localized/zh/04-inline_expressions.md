# 使用简短的内联表达式

**试试这个:** 编辑名称和分数。简短表达式直接从其节点的其他属性更新问候和及格/不及格消息。

小表达式直接从其输入计算元素显示的内容。您将了解如何在不添加另一个计算数据字段的情况下格式化本地结果。

**用途:** 数据绑定和内联表达式。

<details>
<summary>更多详情</summary>

**目标:** 计算本地显示值而不存储另一个派生数据字段。

**本课程之前:** [c01 · 公式](01-formula.md), [c03 · 命名逻辑](03-named_logic.md).

## 阅读页面

`==` 启动浏览器表达式。其名称来自同一 Source 节点上的其他属性： `first="^.first"`, `last="^.last"`或 `score="^.score"`.

```python
result.h2("==first + ' ' + last", first="^.first", last="^.last", id="full-name")
```

判决使用分数来处理文本、类和标题；SVG 条使用分数 × 3 来处理宽度。按钮的 `action` 设置 `.started` 在 `disabled` 变为假之后。

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建它。绑定、操作和任何逻辑在浏览器中执行；包含 JavaScript 的 Python 字符串不由 Python 执行。

## 试试看并预测结果

1. 期望 Ada Lovelace，分数 40，“不及格”，条形宽度 120 和开始已禁用。
2. 将分数移至 60：判决变为及格，宽度变为 180。
3. 接受规则，然后开始：已启动文本出现。

## 更改它并检查自己

在恰好分数 50 时预测结果，然后试试。

**答案:** 及格且宽度 150，因为条件使用 `>= 50`。将其更改为 `> 50` 更改该边界，而不是绑定机制。

## 跨阶段的相同示例

对于仅由一个显示使用的值，比较 `.full_name` dataFormula 加上 `^.full_name` 标题与上面的 `==` 标题：它移除了额外的目标和提供者。两者都是 0.2.0 选择。当结果在其他地方需要时保留命名/共享公式；较少的行数不是唯一的标准。

## 限制和下一步

内联表达式/脚本需要允许的 CSP 配置文件，不是从数据加载的代码。不要教已弃用的 SET 宏。表达式不能使用另一个 `==` 属性作为计算依赖项；当多个节点需要一个结果时使用数据公式。

对于属性模板，比较 [c16 · 属性投影](../03-events/03-attribute_projection.md)：槽 `{name}` 在 `:` 之后读取已声明的兄弟属性，普通 `${name}` 文本保持字面。两者都不允许 `==` 属性链。

继续 [c05 · 节点方法](05-node_methods.md)。另请参阅 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) 说明完整的约定。

**示例数据:** `04-inline_expressions_data.tytx` 在Python和JavaScript中提供初始Bag。界面默认值初始化UI状态；绑定处理后续编辑。

</details>

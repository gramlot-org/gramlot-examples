# 使用 dataFormula 计算值

**试试这个:** 更改价格或数量并跟踪计算结果。仅更改增值税不会重新计算总额：它的 = 指针在下一次总额变化时才被读取。

公式从字段中计算结果。你可以了解哪些输入触发计算，哪些在运行时是只读的： `^` 跟踪更改，而 `=` 提供当前值。

**使用:** 数据绑定和公式。

<details>
<summary>更多详情</summary>

**目标:** 将计算依赖项与执行时读取的只读值分开。

**学习本课之前:** [b01 · 指针](../../02-binding/01-paths_and_updates/01-pointers.md), [b03 · 设置器和默认值](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b04 · 原生编辑](../../02-binding/02-editing/01-native_editing.md).

## 阅读页面

第一个 `dataFormula` 计算 price × quantity 进入 `.total`；gross 依赖于 total 但仅 **读取** 增值税。size 的公式使用 `_if`/`_else`. `_init=True` 在初始数据和默认值安装后进行评估。

```python
pane.dataFormula(".total", "price * quantity", price="^.price", quantity="^.quantity", _init=True)
```

公式返回其结果；提供者写入它。JavaScript 表达式在浏览器中运行，即使在 Python 字符串内也是如此。结果路径是裸路径，不是 `^.total`.

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建。绑定、操作和任何逻辑在浏览器中执行；包含 JavaScript 的 Python 字符串不由 Python 执行。

## 尝试并预测结果

1. 最初 price 12.5 × quantity 4 给出 total 50、gross 60 和「小订单」。
2. 将增值税从 0.2 更改为 0.1：gross 保持 60。
3. 将数量更改为 8：total 变为 100，gross 110；size 保持「小订单」因为条件是 **大于** 100.

## 更改并自己检查

将 `vat="=.vat"` 更改为 `vat="^.vat"`，重新加载并仅将增值税更改为 0.1。

**答案:** gross 现在立即变为 55。增值税成为触发器。公式体未更改；一个声明改变了依赖关系跟踪。

## 跨阶段的相同示例

之前 e05 在构建 Source 时计算一次总数。在 0.2.0 中， `dataFormula` 声明要重新计算的内容和哪些路径触发它。与显式调用的控制器相比 `this.SET('.total', price * quantity)`，公式体仅返回 `price * quantity`；目标声明拥有写入权。这些是同一发布版本中的两种形式，而非虚构的后期发布版本。

## 限制和下一步

公式用于派生值；使用控制器处理副作用。这里的增值税是分数（0.2），而 c09 后来使用百分比（22）；不要原封不动地复制该数字。

继续 [c02 · 控制器](02-controller.md)。见 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) 解释完整的契约。

**示例数据:** `01-formula_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

</details>

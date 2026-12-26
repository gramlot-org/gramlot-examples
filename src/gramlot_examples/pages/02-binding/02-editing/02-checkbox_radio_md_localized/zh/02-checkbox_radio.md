# 布尔值和单一选择

**试试这个:** 切换复选框，然后选择一个单选按钮选项。读数显示存储在 Data 中的布尔值和选定的代码。

复选框和单选按钮控制布尔值。您将学习如何表示是/否选择，以及单选按钮如何保持单一选择被选中。

**用途:** Source、Data、指针和原生绑定。无端点调用。

<details>
<summary>更多详情</summary>

**目标:** 将复选框和单选组建模为布尔 Data。

**本课之前:** [b04 · 原生编辑](01-native_editing.md).

## 阅读页面

复选框的绑定 `value` 是布尔值。每个单选按钮有一个单独的布尔路径； `group="plan"` 使它们互斥。运行时提供 DOM 组名称。

```python
row.input(type="radio", group="plan", value=f"^.plan.{key}", id=key)
```

仅 `.plan.plus` 始值为真。Basic 和 Team 开始为空；选择其中一个将其写为真，并将之前选中的路径写为假。

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建。绑定、操作和任何逻辑在浏览器中执行；包含 JavaScript 的 Python 字符串不被 Python 执行。

## 试试看，预测结果

1. Newsletter 被选中，Paper invoice 关闭，Plus 被选中。
2. 选择 Team：Plus 变为假，Team 变为真，Basic 保持空。
3. 选择 Basic：Basic 变为真，Team 变为假，Plus 保持假。

## 更改并检查自己

添加 `("pro", "Pro")` 到 `PLANS` 并包括 `plan.pro` 在显示的键列表中。

**答案:** 新单选按钮加入同一组。选中时它变为真，旧选择变为假。无需手动循环清除所有单选路径。

## 限制和下一步

单选按钮的绑定值不是字符串枚举。未选中的路径不必都被写为假。使用现有 `group` 约定而不是手动分配共享的原生名称。

继续 [b06 · 样式和可见性](../03-presentation/01-style_and_visibility.md)。另请参阅 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) 说明完整约定。

**示例数据:** `02-checkbox_radio_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认初始化 UI 状态；绑定处理后续编辑。

</details>

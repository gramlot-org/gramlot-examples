# 使用multiValueEditor编辑计数器

更改 **标题** 为 *Miles walked*, 设置 **Count** 为 *5* 并重命名按钮 *Add a mile*.
按一次。预览和编辑器都显示 *6*. 打开 **Disabled** 以防止另一次增加。

## 添加属性

1. 在 **Button attributes**, 移除 **Disabled** 使用 **×**. 您可以再次按下按钮。
2. 打开 **Property name**, 从建议中选择并按 `disabled` 复选框返回，因为字段描述仍然声明为布尔值。 **+**. 该复选框返回是因为字段描述仍然声明为布尔值。
3. 在 **Counter values**, 键入 `goal` 作为新属性名称，选择 **Number** 并按 **+**. Enter *20* 在新行中。打开检查器查找 `counter.score.goal` 在Data中。预览仅显示其读取的字段，因此添加目标不会改变计数。

## 跟随编辑

两个编辑器使用同一个Data Bag的不同部分。

| 编辑器 | 字段所在位置 | 在预览中的绑定 |
| --- | --- | --- |
| Button attributes | 该 `.props` 节点 | `^.props?variant` |
| 的属性 | Counter values `.score` Bag的子项 | `^.score.count` |

使用 `rowMode="attributes"`，按钮从一个节点读取标题、变体和禁用状态。 使用 `rowMode="values"`，计数器从三个子节点读取文本值、整数和颜色。按钮写入的 `.score.count` 也显示在第二个编辑器中。

每个 `fields` Bag 描述如何编辑数据。其节点标签与属性名称匹配。 `label` 属性提供可见的标题， `dtype` 标识值类型，
`widget` 选择特定的控件。变体使用 `filteringSelect` 有四个选择。重音使用 `colorpicker`。更改它以重新着色计数旁边的条纹。

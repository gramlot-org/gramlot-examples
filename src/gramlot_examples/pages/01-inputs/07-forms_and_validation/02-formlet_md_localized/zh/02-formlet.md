# 使用 formlet 排列字段

**试试看:** 在一列和两列之间切换。相同的字段会移动而不会丢失其值；备注保持自己的标签位置覆盖。

在列中排列字段并共享标签设置。更改布局会保留每个字段及其草稿。

**使用:** 0.3 输入和布局集合、labelbox 和 Source/Data 绑定。无数据库、表单保存服务或端点。

<details>
<summary>更多详情</summary>

`formlet` 自动将左标签调整为每个呈现列中最宽标签的大小，无需固定标签宽度。它提供网格和共享 `lbl_*` / `box_*` 默认值。字段自己的声明优先。包含指针的默认值在 formlet 的 Data 范围内解析。布局更新保留相同的控件、焦点和未提交的文本。 `columns` 接受整数或 CSS 轨道列表； `col_min_width` 选择响应式网格，如 GroupBox 所示。使用库设置预览其他标签位置。

**示例数据:** `02-formlet_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认值初始化 UI 状态；绑定处理后续编辑。

</details>

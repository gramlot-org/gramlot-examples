# 多行文本字段

**试试这个:** 编辑任一备注。两个多行字段共享相同文本；选项让您可以比较实时编辑与离开字段后的更新。

两个多行字段共享一个备注。切换实时编辑或禁用控件，同时保持文本和选择。

**使用:** 0.3 输入集合、共享标签框、Source、Data 和绑定。无端点调用、存储或验证引擎。

<details>
<summary>更多详情</summary>

`textBoxArea` 包装原生 textarea； `rows` 和 `cols` 设置其可见大小。关闭实时编辑时，离开字段以提交。启用时，第二个字段跟随每次编辑。原生 `textarea` 在较早的 HTML 课程中仍可用。

所有控件使用 `lbl`, `lbl_position` （默认为 TL；指针使其跟随 Data）和共享的 `lbl_`/`box_` 样式前缀。禁用控件以比较其常见行为。标签布局变体在库页脚的设置（⚙）中。

**示例数据:** `02-text_box_area_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认初始化 UI 状态；绑定处理后续编辑。

</details>

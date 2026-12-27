# 合并自由文本和建议

**试试这个:** 选择建议的城市,然后输入列表外的城市。两者都被接受:建议辅助自由文本而非限制它。

选择建议的城市或输入不同的城市。两个字段共享相同的文本;建议不会限制您可以输入的内容。

**使用:** 0.3 输入集合、labelbox、Source 和 Data 绑定。无端点或验证引擎。

<details>
<summary>更多详情</summary>

输入 `Pa` 并选择 **Paris** 从建议中。然后输入列表中不存在的城市并按 Enter 或离开字段:新文本被接受并出现在两个控件中。

```python
fields.comboBox(value="^choice", values="Rome,Paris,Berlin", lbl="City")
```

`comboBox` 存储文本,包括所选建议的标题。比较 **筛选选择**, 仅接受列出的选项并存储其代码。如果 `values` 包含 `code:Caption` 对,comboBox 仍然存储标题,而非代码。

箭头打开所有建议。上/下移动高亮;Enter 或点击选择。Escape 取消未提交的草稿。空文本写入空字符串;未触及的初始 null 保持 null。 `live=True` 通过与 textbox 相同的绑定和输入法处理启用键入时的文本更新。

`values`, `lbl_position` 和 readonly 可跟随 Data 指针。更改标签可保留输入和光标。卡片和字段保持紧凑,使用共享的 `lbl_` 和 `box_` 样式契约。

**示例数据:** `05-combo_box_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认值初始化 UI 状态;绑定处理后续编辑。

</details>

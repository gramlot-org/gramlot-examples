# 搜索列表并选择值

**试试这个:** 搜索投递标题并选择它。第二个字段如下；读数显示其代码而非显示的标题。

搜索标题，存储其代码。两个字段共享同一选择和同一列表。

**使用:** 0.3 输入集合、共享标签框、Source 和 Data 绑定。无端点或验证引擎。

<details>
<summary>更多详情</summary>

类型 `Exp`，然后按 Enter 或点击 **表达式**. 数据存储 `express`，同时两个字段显示 **表达式**. 箭头按钮打开所有选择；使用上/下移动，按 Enter 选择。Escape 恢复已提交的标题。清空并离开字段写入 null。未知标题保持为无效草稿，不覆盖 Data。

`values="^choices"` 读取 `code:Caption` 从 Data 以逗号分隔的对。更新该值刷新选择。 `filteringSelect` 是一个组件；纯 `select` 保持为原生 HTML 元素。

```python
fields.filteringSelect(value="^choice", values="^choices", lbl="Delivery")
```

启用只读模式而不替换输入；标签布局变体在库页脚的设置 (⚙) 中。两个字段使用相同的 `lbl_` 和 `box_` 与早期控件的契约，具有紧凑卡片和受限字段宽度。

**示例数据:** `03-filtering_select_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认初始化 UI 状态；绑定处理后续编辑。

</details>

# groupBox：分组字段并复制数据

**试试这个:** 编辑客户，然后使用该组的复制命令。仅复制该数据路径；另一组中的备注被排除。TYTX 保留类型。

在标题下对客户数据分组。复制带有其类型的 TYTX 或从复制菜单中选择纯 JSON。

**使用:** 0.3 输入和布局集合、labelbox 和 Source/Data 绑定。无数据库、表单保存服务或端点。

<details>
<summary>更多详情</summary>

`groupBox` 在插槽式 Source 子元素周围提供标题。 `lbl_variant="underline"` 提供较浅的标题。 `copy=True` 读取组明确指定处的当前 Bag `datapath`，包括嵌套数据。默认剪贴板文本是 TYTX，保留支持的类型和节点属性。菜单的 JSON 选项将 Bag 值用作普通对象；它省略节点属性，可能会丢失类型区分。它不复制呈现的文本、被拒绝的草稿或无关的数据。浏览器必须允许剪贴板写入；被拒绝的操作在复制操作旁边报告，不改变数据。

**示例数据:** `06-group_box_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认值初始化 UI 状态；绑定处理后续编辑。

</details>

## 可选择的标题

打开 **内部备注** 旁边的小 chevron 并选择 **公开备注**. `lbl_values` 提供 `code:Caption` 选择； `lbl_value="^other.kind"` 读取和写入数据中的代码。标题显示其标题。备注及其小部件保持不变：选择标题不会替换内容。同一 Labelbox 菜单适用于普通 HTML 和输入组件。纯 `lbl` 保持为固定标签。

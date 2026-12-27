# 下拉菜单和命令菜单

**尝试一下:** 打开导出并选择 CSV。按住 Shift 重复：该命令也会成为主操作。不可用项无法执行。

主表面执行；箭头打开菜单。Shift 选择命令以运行它并将其设为默认值。

**用途:** 内置命令组件、Source、Data 和共享操作引擎。无端点或数据库。

<details>
<summary>更多细节</summary>

`dropDownButton` 是一个分割命令：主表面永远不会打开其菜单。箭头打开它；箭头键、Home/End 和 Escape 导航或关闭它。常规选择仅执行；Shift+选择执行并更改默认操作/标题。 `persist=True` 需要稳定的 ID，并将此页面 URL 的项代码保存在浏览器存储中。不存储任何可执行内容。在触摸上，普通选择执行；设置默认值目前需要 Shift。这是一个本地平面菜单，没有嵌套菜单或按钮栏。

**示例数据:** `03-dropdown_button_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认值初始化 UI 状态；绑定处理后续编辑。

</details>

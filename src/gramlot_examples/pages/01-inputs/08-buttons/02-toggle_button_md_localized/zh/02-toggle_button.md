# 切换按钮和选择状态

**尝试一下:** 切换“启用”并比较其复选框。然后尝试“只读”和“禁用”：命令的状态和是否可以编辑是两个独立的问题。

命令按钮和复选框共享一个布尔值。LED 和 aria-pressed 跟随 Data。

**使用:** 内置命令组件、Source、Data 和共享操作引擎；切换示例还使用输入和布局。无端点或数据库。

<details>
<summary>更多详情</summary>

`toggleButton(value="^enabled")` 通过共享 Data 适配器写入布尔值。LED 和 aria-pressed 显示当前状态；Space 和 Enter 激活原生内部按钮。状态在可选操作前改变；操作确认不会撤销状态改变。只读和禁用阻止用户切换，而外部 Data 仍可改变状态。

**示例数据:** `02-toggle_button_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认值初始化 UI 状态；绑定处理后续编辑。

</details>

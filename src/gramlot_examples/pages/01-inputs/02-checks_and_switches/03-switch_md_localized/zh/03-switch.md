# 将布尔值显示为开关

**试试这个:** 点击开关或聚焦它并按空格键。普通复选框遵循相同的布尔值；比较只读和禁用行为。

开关和复选框共享一个布尔值。比较它们的外观、标题和只读状态。

**使用:** 0.3 输入和布局集合、labelbox 和 Source/Data 绑定。无数据库、表单保存服务或端点。

<details>
<summary>更多细节</summary>

`checkbox(mode="switch")` 保留现有的布尔值、labelbox、验证和本机复选框编辑。其内部输入公开 `role="switch"`；空格切换它。 `readonly` 和 `disabled` 防止更改。默认模式保持 `checkbox`。第一个开关使用 `switch_color="^switch_color"`，初始为紫色。更改该 Data 值以更改其活跃轨道颜色；将其设置为 null 以恢复主题。关闭状态和其他开关保持其主题颜色。否则颜色遵循主题，触摸模式会扩大可点击标题区域。

</details>

# 内联和弹出式日历

**试一下:** 在内联日历中选择一天，然后打开弹出式日历。两个日历和文本字段遵循相同的日期。

选择一天或输入日期。内联日历、弹出式和纯文本字段共享相同的数据值。了解何时在页面旁边使用日历或在日期字段内使用日历。

**用途:** 使用 0.3 输入集合、标签框和类型化数据绑定。没有端点、存储或验证引擎。

<details>
<summary>更多详情</summary>

```python
fields.dateTextBox(value="^date", lbl="With popup")
fields.dateTextBox(value="^date", lbl="Text only", calendar=False)
fields.dateCalendar(value="^date", lbl="Choose a day")
```

`dateTextBox` 默认有日历按钮（`calendar=True`). `dateCalendar` 直接在页面中显示相同的日历。所有三个声明使用相同的指针：选择或输入日期会更新每个视图。数据保存的是民用日期（`D`），从不是格式化的标题。 **清空** 写入 null； **今天** 和自然语言输入使用浏览器中的今天本地日期。初始示例值不设置参考日。应用程序可以明确提供 `workdate` 当需要不同的工作日期时。

使用箭头浏览月份。在日网格中，箭头键按天/周移动，Home/End 移动到星期一/星期日，PageUp/PageDown 更改月份，Enter 或 Space 选择。仅导航不会改变数据。Alt+Down 打开文本字段的日历；Escape 关闭它并将焦点返回到字段。弹出式选择立即提交日期。无效文本保持为草稿，直到更正或取消。

日历的周为星期一开头；月/日标题遵循页面区域设置（`it-IT` 此处）。 **只读** 锁定所有三个控件。使用库页脚中的设置（⚙）来比较标签位置。日历共享 `lbl_position`, `lbl_` 和 `box_` 其他输入的合同。卡片保持在 24rem 内，文本字段保持在 14rem 内。

**示例数据:** `03-date_calendar_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

</details>

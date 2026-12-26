# 日期字段

**试试这个:** 输入 domani 并离开字段。比较长和短意大利日期格式：它们代表相同的公历日期。

输入日历日期或词语如 oggi 或 domani。两个字段共享一个公历日期。

**用途:** 使用 0.3 输入集合、labelbox、类型化 Data、页面区域设置和 Gramlot 格式化。无端点调用或验证引擎。

<details>
<summary>更多详情</summary>

页面区域设置是 `it-IT`。聚焦字段以编辑其短日期；离开它以查看其选择的 `format`。尝试 `18/10/2026`, `oggi` 和 `domani`。词语如 `ieri`, `oggi` 和 `domani` 相对于浏览器中的今天，与字段中已有的日期无关。可以显式设置 `workdate="YYYY-MM-DD"` 来指定应用所需的其他参考日期。

Data 值是 Python `date`，作为 TYTX 传输 `D`；JavaScript 将其表示为 UTC 午夜的 Date。它仍然是公历日期，与页面时区无关。 `31/02/2026` 无效且不更改 Data。期间表达式被拒绝：此字段编辑一个完整日期。清空写入 null；Escape 取消草稿。控件首先是文本编辑器；第一个字段的日历弹出框如下所述。

使字段为只读；尝试来自库页脚中设置（⚙）的标签布局变体。两个控件都保持共享 labelbox 契约（`lbl_` 和 `box_`）。卡片保持在 24rem 内。

**示例数据:** `01-date_textbox_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认值初始化 UI 状态；绑定处理后续编辑。

</details>

第一个字段也打开日历（Alt+Down 或其按钮）。第二个使用 `calendar=False` 保持仅文本编辑。见 **日期日历** 独立视图和共享绑定。

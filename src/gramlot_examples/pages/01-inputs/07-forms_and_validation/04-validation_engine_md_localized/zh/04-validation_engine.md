# 验证规则

**试试这个:** 试试空名称、数量 11 和格式错误的电子邮件。比较草稿与已接受数据，然后将电子邮件警告设为阻止并重试。

带标签的 groupBox 包含四个聚焦块，每个块都有自己的 formlet。它们共享相同的 `profile` 数据 Bag。试试必需值、长度、规范化、条件规则、警告和异步验证。组复制图标将已接受的 `profile` Bag 复制为 TYTX；其菜单还提供 JSON。无效草稿不会被复制。可展开的已接受数据面板显示实际更改内容。

**使用:** 共享输入验证、Source 条件、命名 Logic 和类型化 RPC。端点也在无服务器 Worker 中运行。无数据库或表单保存服务。

<details><summary>更多详情</summary>

```python
group = main_content.groupBox(datapath="profile", copy=True, lbl="Profile")
fields = group.formlet(lbl_position="L")
fields.textbox(value="^.code", validate_case="upper", validate_regex="(?:^[A-Z]{2,6}$)")
fields.textbox(value="^.email", validate_email=True, validate_email_iswarning="^.strict:=!{}")
fields.textbox(value="^.nickname", validate_call="checkNickname")
fields.textbox(value="^.remote_name", validate_remote="check_name")
```

清除名称或约会时间以测试必需值。在备注中写入超过 40 个字符。交付接受列出的选择且不能为空。groupBox 声明 `datapath="profile"` 一次；其 formlet 继承它，字段使用相对 `^.field` 指针。formlet 自动左对齐标签，无需固定标签宽度。

试试 `abc` 在代码中：已接受的值变为 `ABC`。清除回退值：它变为 Guest。数量拒绝 0–10 以外的值。格式错误的电子邮件被接受并带有警告，除非阻止开关打开。长度条件读取已解析的 `validate_enabled` 参数为 `enabled`.

本地回调保留 `admin`。端点保留 `taken` 并将已接受的名称规范化为大写。它返回验证结果；它不写入数据。请求待处理时，数据保留其最后值。再次编辑、更改规则或移除字段会使旧响应过时。超时和传输错误拒绝候选值。

`validate_onAccept` 在数据写入后运行。 `validate_onReject` 看到被拒绝的候选值，而数据仍包含其前一个值。命名 Logic 接收 `(node, {value, result, validations, userChange, ...parameters})`；小的内联条件/主体必须源于已激活的 Source。完整语法在核心组件指南中有文档记录。

**示例数据:** `04-validation_engine_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

</details>

## 比较变体

| 块 | 要改变什么 | 要观察什么 |
| --- | --- | --- |
| 必需和范围 | 清除名称或日期；输入数量 11；写一个长注释 | 必需、长度和类型化值限制 |
| 规范化 | 输入 `abc`；清除回退值 | `ABC` 和 `Guest` 成为接受的值 |
| 警告和条件 | 更改两个开关，然后重试字段 | 同一个候选项可根据 Data 发出警告或失败 |
| 回调和远程 | 尝试 `admin` 和 `taken`，然后是有效名称 | 本地回调和待处理的服务器检查 |

`main` 组成这些块。每个方法仅显示该族声明；
`accepted_values` 显示其共享结果。这些是表单会话外的字段验证；Form state 课程显示表单所有的草稿、错误和保存。

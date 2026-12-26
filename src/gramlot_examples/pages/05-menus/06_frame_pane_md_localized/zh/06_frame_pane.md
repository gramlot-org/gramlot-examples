# 框架区域和命令

`framePane` 重用 `borderContainer` 布局并公开 `top`, `bottom`, `left`,
`right`及 `center`。首次访问创建一个真实的 `contentPane` Source 节点；进一步的访问返回它。未使用的区域不占用空间。区域接受普通内容，不会自动创建菜单。

| 区域 | 示例内容 |
| --- | --- |
| top | 两个独立的水平栏，垂直堆叠 |
| left | 两个垂直栏，在相邻列中 |
| right | 普通说明内容 |
| bottom | 另一个水平栏 |
| center | 文档接收者和嵌套框架 |

```python
frame = root.framePane(height="520px")
frame.top.menu(presentation="bar").menuline("documenti:save")
editor = frame.center.contentPane(
    frameTarget=True, node_label="editor", selfsubscribe_save="receive")
```

恰好标记了一个中央内容节点 `frameTarget=True`。命令查找其最近的框架并发布到该节点。缺失或重复的接收者会阻止分发并显示诊断；不会回退到外部框架。

点击 Top、Left 或 Bottom 并比较显示的发送者和目标。然后点击 Inner Save：仅内部结果改变。外部接收者保持不同，即使它包含嵌套框架。Shift+点击改变捕获的修饰符。

本地消息恰好有五个字段： `sender`, `target`, `command`,
`parameters`及 `modifiers`。发送者和目标是实时 Source 节点；参数和修饰符在激活时捕获。示例不添加 DOM 查找或页面全局消息总线。窗口标题栏、拖动、调整大小和模态属于后来的对话框/浮动增量，不属于此框架协议。

## 阅读组合

`main` 声明外部框架及其中央接收者。 `region_tools` 填充周围区域； `nested_frame` 为其内部命令提供单独的接收者。比较点击外部命令后报告的目标，然后 Inner Save。

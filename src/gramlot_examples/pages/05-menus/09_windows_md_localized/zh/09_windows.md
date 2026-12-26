# 窗口命令

`dialog` 和 `floatingPane` 来自布局集合。 `html_dialog` 始终表示原生 HTML，并保持可用于低级框架使用。

```python
window = root.dialog(title="Editor", open="^editor.open",
                     movable=True, resizable=True, collapsible=True,
                     maximizable=True, maximized="^editor.maximized",
                     beforeClose="beforeClose", width="440px", height="360px")
frame = window.frame
frame.top.menu(presentation="bar").menuline("documenti:save")
frame.center.contentPane(frameTarget=True, selfsubscribe_save="save")
frame.bottom.menu(presentation="bar").menuline(caption="Close", action="closeWindow")
```

框架是 Source 的子元素，与独立 framePane 具有相同的五个区域助手。窗口标题控件是单独的镶件。打开/折叠和几何体可以绑定到 Data；完成的拖动/调整大小一次写入几何体。普通 `^` 绑定写回；字面和只读绑定保留标准组件规则。

Dialog 阻止文档交互，即使折叠。Floating 是非模态的。Dialog 移动/调整大小/折叠默认关闭；floating 默认打开。两者都从关闭状态开始并允许关闭。折叠保留框架并恢复其展开的尺寸。关闭保留挂载的内容和草稿；删除 Source 处置窗口。

`beforeClose` 是一个名为 Logic 的方法，使用窗口 Source 和 `{reason}`调用。它返回 bool 或 Promise<bool>；false 否决。X、Escape 和 Source
`requestClose(reason)` 使用此守卫。将绑定的打开显式设置为 false 会绕过它。Source 删除是拆卸。无效结果/错误使窗口保持打开并带有诊断。重复的待处理关闭请求被合并，关闭/处置后的陈旧完成被忽略。Escape 和 X 尊重可关闭。

尝试使用标题/句柄和箭头进行键盘移动/调整大小、焦点恢复、将 Save 路由到每个框架、关闭否决、多个窗口和后台编辑。原生模态是其文档的本地模式；它不会阻止包含的 iframe。最大化在两个组件上都是选择加入（`maximizable=True`); `maximized` 默认为 false 并支持双向绑定。□ 填充文档视口，❐ 恢复正常几何体（如果视口已缩小，则固定）。最大化暂停移动和调整大小，而不改变其创建的设置。折叠是独立的：折叠的最大化窗口展开回视口大小。Dialog 通过这些转换在相同的模态会话中保持；floating 保持非模态。关闭/重新打开保留状态和内容。几何体绑定继续描述正常矩形，而不是最大化视口。禁用可最大化恢复正常大小。跨重新加载的持久几何体和稳定成熟性仍不在此试用范围内。

## 阅读组合

两个窗口都调用 `contents` 以构建其框架。打开每个并尝试背景控件：模态性是刻意的差异。然后移动、调整大小、折叠和最大化；关闭和重新打开必须保留页面数据。

## 字段标签

`lbl` 声明可见标签并通过共享标签框将其与输入相关联。不需要单独的 HTML 标签或重复的 ARIA 名称。

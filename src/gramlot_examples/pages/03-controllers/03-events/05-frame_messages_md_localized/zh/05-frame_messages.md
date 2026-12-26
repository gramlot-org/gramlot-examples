# 在框架之间交换消息

**试试这个:** 向子框架发送消息，然后从中回复。比较两个日志以查看每个框架接收了哪条消息。

向嵌入的页面发送消息，然后从该页面回复。该示例重复使用来自 **发布和订阅** 的页面主题接收器并向 `publish`.

**添加目标。使用:** Source、Data、名为 Logic 的命名、编写的 iframe 引用和直接父子关系 `postMessage`。没有端点调用或服务器消息。

**试试看:** 编辑外部消息并在按钮启用后按一次“发送给子框架”。两个摘要都会改变：发布首先是本地的，然后到达所选的子框架。编辑子框架的消息并按其“回复给父框架”。子框架首先本地发布，父框架接收回复。

<details>
<summary>更多细节</summary>

iframe `src` 绑定到 `^.frame_url` ，其大小来自课程样式表的 `frame-preview` 类。设置控制器使用相同的页面和 `.frame_url` 哈希值编写 `#child` ，因此页面在 iframe 内打开自己。iframe 设置 `src_wrapper="data"` 以加载示例数据而不重复库标题和选项卡。在该子页面中，控制器隐藏父部分并不写入 URL，因此嵌套在一个子框架后停止。URL 哈希仅是此示例的模式选择器；它不是消息传递地址。

Python 和 JavaScript 都将 iframe Source 传递为 `target`。Logic 使用 `{topic: 'message', iframe: target}`。子框架使用 `{topic: 'message', parent: true}`。所有跨框架调用都使用 postMessage，包括同源页面；每个接收页面激活其普通的 subscribe_message 控制器。

发送给子框架最初是禁用的。当子框架准备好接收消息时，iframe 的 `onStarted` 处理程序将 `.childReady` 设置为 true，绑定启用按钮。如果连接中断，发送方显示传递错误。没有自动队列或广播。Source/DOM 对象保持本地：iframe 引用选择本地目标，而只有消息数据跨越连接。重新加载子框架建立新连接。

**练习:** 添加另一个属有的子框架并仅发送到其引用。 **答案:** 本地传递仍然发生，但只有所选的子框架接收远程副本。此版本中没有递归广播。

**示例数据:** `05-frame_messages_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

</details>

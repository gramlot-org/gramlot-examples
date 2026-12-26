# 从页面族发布

同一个客户课程在直接iframe、中间iframe和独立打开的连接窗口中运行。画廊是主页面：它拥有唯一的物理WebSocket。打开的窗口通过rel="opener"保留其开启者；它们属于同一个Gramlot族。

1. 在直接iframe中加载客户1。
2. 在嵌套iframe中加载客户2。直接iframe仍显示客户1。
3. 打开一个连接的客户窗口并在其中加载客户2。
4. 使用在嵌套iframe内打开连接副本，然后在新窗口中
   创建另一代。加载客户1，然后尝试99。
5. 关闭一个中间窗口：它自己的子窗口关闭；兄弟框架
   保持可用。关闭主画廊关闭所有连接的后代。

每个客户页面都有不同的pageId和自己的PageStore Bag。其按钮使用gramlot.publish({topic: 'load_customer', server: true}, {pkey})保持不变。共享的族协议将发布内容通过父级路由到主要和服务器。省略pageId针对发送者的存储，而不是主要的存储。接受和绑定器更改返回到正确的子级。

客户PageStore及其订阅控制器在前面的课程02_customer_lookup.py中。中间容器是04_nested_branch.py；它不添加传输或应用程序消息代码。所有UI都是普通的Gramlot Source。不使用worker、手动构造的WebSocket或并行postMessage协议。

要检查传输，打开主要浏览器的网络面板：有一个WebSocket到gramlot/store。子页面不打开自己的套接字。

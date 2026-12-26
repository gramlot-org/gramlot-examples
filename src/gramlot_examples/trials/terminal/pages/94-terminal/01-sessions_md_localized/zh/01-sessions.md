# 回显和本地Shell

上方的终端连接到 `echo` 会话。类型：每个按键都会发送到服务器并返回。 **回车** 开始新的一行。上方的栏显示组件写入Data的值： `connected`, `columns` 和 `rows`。调整窗口大小，列会随之改变。

在开发服务器上（`GRAMLOT_DEV` 已设置）第二个终端打开 `shell`
会话：伪终端上的本地Shell。尝试 `ls`, `top` 或 `vim`、箭头、
**Tab** 和 **Ctrl-C**. 终端的大小达到Shell，所以 `top` 在新大小处重绘。

Page声明 `terminal(session='echo')`。PageStore用 `@terminal` 装饰器声明会话：一个接收会话的异步方法，使用 `read`, `write` 和 `resized`。字节在自己的WebSocket上传输，
`/gramlot/terminal`不通过Data。 `write` 等待，同时屏幕上有1MB尚未写入，所以Shell的读取速度不会快于浏览器的绘制速度。

Shell以服务器进程的权限运行。它永远不会在没有 `GRAMLOT_DEV`的服务器上提供。它仅回答来自这台机器的连接（`session.client` 是回环地址），因为另一台机器上的程序可以发送任何 `Host` 标头。它也仅回答在 `localhost` 或
`127.0.0.1` (`session.host`打开的页面：套接字的源检查比较 `Origin` 与
`Host`，本地浏览器中的DNS重新绑定页面可以使其相等。

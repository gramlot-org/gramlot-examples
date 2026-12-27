# 发布客户请求

浏览器发布 load_customer 带有命名的 pkey 参数。省略 pageId 会选择其自己的 PageStore。 subscribe_load_customer=True 激活命名的服务器控制器。

1. 加载键 1：Mario Rossi 出现，状态变为已加载。
2. 加载键 2：Anna Bianchi 替换记录，已加载的 ID 变为 2。
3. 加载键 99：状态变为错误，显示“找不到客户”。Anna 和她的已加载 ID 保持可见。
4. 再次加载键 1：错误清除，记录更改。

customer.record 包含记录。customer?pkey 和 customer?status 是节点属性；customer.error 包含业务错误。dataBinder 将该分支映射到 view.customer。客户端通过普通绑定作出反应。

发布 ok 在订阅者执行前确认验证和接受；这不是查找结果。预期的错误由控制器明确捕获并写入 Data；意外的异常由服务器记录。没有隐式错误路径或完成响应。

固定的记录使示例无需数据库即可运行。替换 read_customer 为应用程序数据库访问。控制器当前同步运行；加载可能太快而看不到。


成功时 PageStore 发布 customer_loaded 到已验证的发送方 page_id。浏览器的 subscribe_customer_loaded dataController 写入通知 分支显示为 **服务器事件**. 在跨页使用中，这会出现在发送方， 而绑定器更新接收方。接受和此事件是独立的。

浏览器控制器也读取 _subscription_metadata.pageId 并显示
**服务器事件 — PageStore ID**. 服务器提供源存储标识 与应用程序负载分开；这不是浏览器接收方 ID。

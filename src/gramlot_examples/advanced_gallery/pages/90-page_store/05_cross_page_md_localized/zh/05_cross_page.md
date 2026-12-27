# 发布到另一个页面

发送者是已连接的子窗口。接收者是具有自己 PageStore 的同级 iframe。两者属于同一所有者并共享画廊的套接字。

1. 打开 **打开发送者窗口**.
2. 复制 **此页面 ID** 从接收者 iframe 复制到发送者的
   **发布到另一个页面 → 接收者页面 ID** 字段。
3. 在发送者中输入客户 1 并点击 **在接收者页面加载**.
   接收者显示 Mario Rossi。发送者显示 **已接受**, 但其自身的
   记录和状态保持不变。
   **发布者页面** 在接收者中显示发送者窗口的页面 ID。
4. 发送密钥 99：发布被接受，而接收者的控制器
   写入 **找不到客户** 到其 Bag 中并保留之前的记录。
5. 将接收者 ID 替换为不存在的 ID：发送者显示拒绝。
   恢复有效 ID 并发送密钥 2 以验证连接仍可用。

现有描述符选择远程存储：

```javascript
gramlot.publish(
    {topic: 'load_customer', server: true, pageId: targetPageId},
    {pkey}
);
```

传输将发送者的 pageId 与 targetPageId 分开保留。接受/错误响应返回到发送者；记录/状态/错误更改通过其绑定器到达接收者。服务器在分派发布前检查所有权。

订阅的控制器接收与有效负载分开的已验证发送者：

```python
def load_customer(self, node, pkey, *, _subscription_metadata):
    sender_page_id = _subscription_metadata["pageId"]
    customer = self.data.get_node("customer")
    customer.set_attr({"status": "loading", "sender_page_id": sender_page_id})
    # Read the record and write the result to customer.record.
```

示例显示 customer?sender_page_id 通过其普通绑定器。元数据标识已发布的子项，而不是其主窗口或接收者。客户端有效负载无法替换此服务器提供的上下文。

接收者输入是明确的教学辅助工具，而不是所有者凭证。所有者边界也适用于独立的主连接。未知、过期和未拥有的目标共享相同的拒绝以避免泄露另一所有者页面的存在。


加载记录后，服务器控制器发布回发送者：

```python
self.publish(
    "customer_loaded", {"pkey": pkey, "record": record},
    page_id=_subscription_metadata["pageId"],
)
```

发送者有一个订阅该主题的普通浏览器控制器：

```python
pane.dataController(
    """
    this.SET('.notification.record', record);
    this.SET('.notification.pkey', pkey);
    this.SET('.notification.sender', _subscription_metadata.pageId);
    """,
    subscribe_customer_loaded=True,
)
```

**服务器事件** 显示此独立通知分支。发送者的绑定客户记录保持不变。此事件独立于初始接受和接收者的绑定器更新；它使用相同的主套接字。密钥 99 不会发出 customer_loaded 事件，因此之前的通知保持不变。 反向发布将传递加入队列；它不会等待浏览器订阅者。


**服务器事件 — PageStore ID** 在子窗口中必须匹配 **此页面 ID**
收件人 iframe 的。服务器从执行发布的 PageStore 生成 metadata.pageId；事件的外部 pageId 保持为浏览器目标。控制器独立于有效负载字段读取 _subscription_metadata。

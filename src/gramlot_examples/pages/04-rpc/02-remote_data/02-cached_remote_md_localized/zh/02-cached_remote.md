# 缓存远程片段

**试试这个:** 从 Lamp 切换到 Spotlight，再切换到 Chair。前两个共享一个分类，所以挂载片段计数器保持不变，直到 Chair。

重新访问 **远程** 具有缓存功能。再次请求相同内容，观察挂载片段计数器：你会了解到不变的输入如何能重用当前片段。计数器衡量的是挂载，而不是网络调用。

**使用:** 数据绑定和缓存的远程 Source。请求规则和就绪条件 `_if` 是当前核心的规则和条件。

<details>
<summary>更多详情</summary>

**目标:** 当相关输入保持不变时，重用最后挂载的片段。

**本课之前:** [b02 · 可变数据路径](../../02-binding/01-paths_and_updates/02-variable_datapath.md), [c12 · 远程](01-remote.md).

## 阅读页面

产品卡使用 b02 的可变数据路径。片段取决于 **分类**, 而不是产品名称：Lamp 和 Spotlight 都是照明产品。 `_onRemote` 在成功挂载后运行。

```python
rules.remote("rules", category="^.category", _cachedRemote=True, _onRemote=ON_REMOTE)
```

**挂载的片段** 计数成功挂载，而不是发送的请求。失败的请求会产生流量但不会增加计数，被 `_cachedRemote` 跳过的请求不会产生任何流量。要验证被跳过的 HTTP 调用，请使用 `contentType: "source"` 和 `name: "rules"`检查网络信封；不计算 bootstrap/main。独立模式使用 Worker 消息代替。

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建。端点/片段方法也在那里执行；绑定和任何 Logic 在浏览器中执行。Worker 不是私有服务器。

## 试试并预测结果

1. 等待 Lamp 的照明规则：挂载的片段 = 1。
2. 选择 Spotlight：产品名称改变，规则保持不变，挂载保持 1，不应发送额外的规则调用。
3. 选择 Chair 并等待：挂载变为 2，座椅规则出现。返回 Lamp 并等待：挂载变为 3。这是一个最后结果缓存，而不是保留所有分类的字典。

## 改变它并自检

仅从声明中移除 `_cachedRemote=True` 重新加载，等待 Lamp，然后选择 Spotlight。

**答案:** 相同的可见规则被请求/挂载再次，计数变为 2。之后恢复该属性。将传输观察与挂载计数分开比较。

## 跨阶段的相同示例

c12 声明了反应式 Source 替换。这里一个 `_cachedRemote=True` 声明消除了页面代码需要记住哪些输入生成了当前显示的片段，以及是否决定再次调用的需求。当片段的相关输入保持相等时，产品上下文可能会改变。

`_cachedRemote` 比较方法名称和 **TYTX 参数快照，在发出请求时获取**, 与进行中的请求进行比较；当没有请求进行中时，与最后挂载的片段进行比较。失败不会替换该记录；从代码挂载的片段（带有 `gramlot.src.remoteSource` 会。就地变动 Bag/对象可以改变下一个快照，即使其对象标识保持不变。重新排列对象键可能会产生不同的快照和额外的调用；不承诺无序规范化。

## 高级实践

在基本试验后单独运行这些。在源代码编辑之间重新加载，以便每次试验都有已知的起始状态。

1. **延迟 A → B → A.** 让 Lamp/照明 (A) 完成挂载。在 HTTP 环境中响应缓慢，选择 Chair/座椅 (B)，然后在 B 完成前选择 Lamp。预期：进行中的请求永远不会被取消。改回 Lamp 在飞行中不发送任何内容：它仅标记节点。当 B 回答时，标记丢弃答案：座椅规则不被挂载， `_onRemote` 不运行。节点随后再次读取当前 Data 并评估 `_cachedRemote` 再次。Lamp 与最后挂载的片段具有相同的参数，因此不发送任何请求。页面保持照明规则，挂载保持 1。观察网络中的两个 `rules` 请求：计数器单独不会显示它们。
2. **可变参数.** 添加一个输入，包含 `value="^context.revision", default=1`和 `context="=context"` 到远程声明。Lamp 挂载后，将修订版本更改为 2 并离开字段，然后选择 Spotlight。预期： `=` 参数单独不是触发器，但后续上下文切换读取修改后的 Bag 并发送新的规则调用。片段方法已忽略未使用的关键字/对象字段；可见文本保持不变，挂载变为 2。这是快照比较，不是同一对象比较。

对于 `_if`，添加一个布尔 Data 复选框和 `enabled="^enabled", _if="enabled"` 到单独副本中的声明。 `_if` 是一个就绪条件：挂载一次后，禁用它不会发出请求、取消任何内容或保持内容原样；启用它以恢复。 `_else` 在条件为假时作为内联代码运行。通过观察来测试请求生命周期，而不是向应用程序添加网络或缓存状态。

## 限制和下一步

`_onRemote` 和条件代码需要内联 CSP 配置文件。假 `_if` 不发起请求，不取消任何操作且可以运行 `_else`。此课程保持方法名称固定： `remote("rules", category="^.category", ...)` 改变类别同时始终调用 `rules`。名称也可以是指针，例如 `remote("^method", ...)`：方法随后从 Data 读取，Source 的读取器不再看到运行的方法。空名称或 null 名称以错误拒绝请求，因此写入 `_if` 在未选择方法时不发起请求。实时 Source 属性变更语义不在本课程范围内。

继续使用 [c14 · Data remote](03-data_remote.md)。见也 [remote content guide](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) 解释完整的契约。

**示例数据:** `02-cached_remote_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

</details>

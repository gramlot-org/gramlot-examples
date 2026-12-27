# 加载远程 Source 片段

**试试看:** 选择 Lamp、Desk 或 Chair。服务器构建所选的详细片段；页面仅替换该部分。

选择会加载由主机构建的页面片段。您将了解何时使用 `remote` 而不是值 `dataRpc`来请求结构。片段方法保持固定；其参数可以改变。

**使用:** 数据绑定和声明式远程 Source。

<details>
<summary>更多详情</summary>

**目标:** 当服务器拥有内容结构时，选择 Source 替换。

**课程前置要求:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c11 · 点击时调用](../01-server_calls/03-call_on_click.md).

## 读取页面

该 `filteringSelect` 写入 `.record_id`. `remote` 属于 details 元素，其带前缀的参数跟在该值后面。Python `@source` / JS `Page.registerSource('details')` 声明一个填充根元素的片段方法。

```python
details = pane.section("Waiting for the server", class_="card stack", id="details")
details.remote("details", record_id="^.record_id")
```

片段包含一个标题和标准段落。它替换元素的 **内容**, 而不是包含的部分。在替换待处理时，早期内容保留。

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建它。Endpoint/片段方法也在那里执行；绑定和任何 Logic 在浏览器中执行。Worker 不是私有服务器。

## 尝试并预测结果

1. 第一次响应后，预期 Lamp 和「3 in stock」。
2. 选择 Chair：预期 Chair 和「12 in stock」。选择 Desk：预期「0 in stock」。
3. 通过 HTTP 检查 `contentType: "source"`, `name: "details"`；不存在应用程序 fetch 或 DOM 插入代码。

## 改变并检查自己

将 `RECORDS` 中 Chair 的库存从 12 改为 7，然后重新加载，再选择 Chair。

**答案:** 返回的片段显示「7 in stock」。改变源常量需要主机重新加载；它不是可编辑的共享数据库。

## 跨阶段的相同示例

在 0.2.14 中， `dataRpc` 将值引入预声明的显示。在 0.2.16 中， `remote` 可以要求 Page 构建该显示的内容。它从页面代码中移除了显式片段请求/挂载协调。对于每个问题都不会自动更短：当客户端已经拥有结构时，保持 `dataRpc` 用于值。

## 高级练习

基本试验后，通过在您的 **源文件中编辑选项的值来选择无效记录** 和重新加载。首先挂载有效记录,然后选择无效的记录。预期先前的内容保持不变并出现控制台失败。之后恢复该选项。不要在远程上发明错误回调。方法名称在此处是固定的;如果来自 Data,空名称或空值名称会拒绝请求并报错,和 `_if` 例如 `_if="record_id"`) 是页面在未选择任何内容时不发出请求的方式。

对于嵌套片段,所有者方法可以在返回的 Source 中声明另一个 `.remote(...)` 。每个片段都有自己的生命周期;本页面不声称是完整的嵌套片段练习。

## 限制和下一步

片段是类型化 Source,不是返回 HTML 文本的端点。元素有一个请求在进行中,其答案总是挂载:飞行过程中的第一个更改等待其参数,并在答案到达时发送,之后的更改在等待时不执行任何操作。缓慢的答案可能会使内容在选择后面保留直到下一个答案到达。删除所有者元素会取消其请求。失败会保留已挂载的内容并报告到控制台;远程没有 dataRpc 样式 `_onError` 回调。

继续 [c13 · 缓存远程](02-cached_remote.md)。另请参阅 [远程内容指南](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) 说明完整合约。

**示例数据:** `01-remote_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态;绑定处理后续编辑。

</details>

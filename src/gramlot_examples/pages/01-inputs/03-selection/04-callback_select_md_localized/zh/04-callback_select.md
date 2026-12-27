# 使用浏览器回调加载选择项

**试试这个:** 搜索 Sample 02 并选择一个结果。浏览器回调读取本地 Bag；选定的代码出现在两个字段中，无需服务器调用。

搜索在此页面生成一次的 100 个随机样本。回调读取 Data Bag，无需服务器请求。

**使用:** 0.3 输入集合、共享标签框、Source 和 Data 绑定以及命名浏览器 Logic。无端点或验证引擎。

<details>
<summary>更多详情</summary>

搜索 `Sample 02` 查看示例 020–029，然后选择一个。第二个字段从选定的代码恢复其标题。再次搜索不会重新生成随机值：查看 `samples` 在 Data 检查器中查看相同的 100 条记录。

Python 声明控制并命名其浏览器 Logic 方法：

```python
fields.callbackSelect(value="^choice", callback="searchChoices", lbl="Sample")
```

Logic 方法接收 `(node, kw)`. `_querystring` 要求匹配； `_id` 要求已在 Data 中的代码的记录。它返回 `{rows, identifier: 'id', caption: 'name'}`。行是具有字符串代码和标题的对象。该示例从由普通启动控制器初始化的 Data Bag 读取它们。不需要端点、手动 DOM 代码或第二个应用程序状态。

回调也可以返回 Promise。控制显示待处理状态，并放弃来自已过时搜索或已删除控制的响应。回调失败显示在输入下方。适用与 Filtering select 中相同的代码/标题、键盘和 invalid-draft 规则。

启用只读模式而不替换输入；标签布局变体位于库页脚中的 Settings（⚙）。两个字段使用相同的 `lbl_` 和 `box_` 合同与早期控制相同，具有紧凑卡片和有界字段宽度。

</details>

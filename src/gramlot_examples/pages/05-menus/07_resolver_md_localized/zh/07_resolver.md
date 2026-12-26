# 5. 解析器拥有的菜单内容

菜单直接拥有其解析器，无需 `dataRemote` 声明或单独的数据作用域。弹出菜单和工具栏导出条目都使用：

```python
menu.menuline(caption="Export").menu(
    resolver="export_menu", resolver_document_id="^document.id",
    resolver_fail="^document.fail", cacheTime=30)
```

子菜单在打开时加载。已更改的解析器参数会使其内容失效；可见的菜单会重新加载，而关闭的菜单会等到打开时才加载。现有的RpcResolver缓存行为适用。带有解析器的永久菜单在挂载时加载。

端点返回一个有序的 `Bag`；节点标签是稳定的出现标识。此课程返回所有三种记录类型：

```python
result.setItem("current", None, kind="command", command="documenti:export",
    parameters=dict(id=document_id, format="PDF"), disabled="^document.locked")
result.setItem("separator", None, kind="separator")
result.setItem("formats", formats_bag, kind="submenu", caption="Other formats")
result.setItem("recent", None, kind="submenu", caption="Recent documents",
    resolver="recent_menu", resolver_document_id=document_id)
```

其他格式是已提供的嵌套Bag。最近的文档有自己的延迟解析器，在打开该子菜单时调用。子菜单选择一个内容源。命令记录没有子Bag；分隔符仅接受其类型。

已检查、已禁用和已隐藏可以包含 `^` 返回记录中的绑定。加载后它们保持活动状态，不需要另外请求。标题是文本字面量；解析器数据无法注入可执行的事件处理程序。

尝试文档0以获取 **无条目**. 启用解析器错误并打开导出以获取
**无法加载 / 重试**. 重试是显式的，不是自动的。禁用错误并重新打开以恢复。端点和Bag模式在Python中可见；接收器的本地效果显示在logic.js中。

## 阅读组合

`main` 复用 `commands` 来支持两种显示方式。 `export_menu` 返回第一个Bag； `recent_menu` 仅在打开其子菜单时调用。保持三个职责分离：Python创建Source、端点返回菜单数据、浏览器Logic处理所选命令。

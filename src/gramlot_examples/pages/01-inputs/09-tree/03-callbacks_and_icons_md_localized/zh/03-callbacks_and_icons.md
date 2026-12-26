# 树形图标和计算标题

**试一试:** 在两个树中展开 Documents，并切换富文本标题。两者读取同一个 Bag；命名的回调选择不同的标签和图标。

比较计算的文本、结构化 HTML 标签和命名 Logic 方法选择的图标。

## 试试看

回调是作为同步命名 Logic 方法调用的 `method(sourceNode, {item, path, opened, selected})`. `getLabel` 覆盖标签计算；否则 `labelAttribute` 先于 `labelCb`。标签回调返回恰好 `{text: string}` 或 `{html: string}`。HTML 通过 DOMPurify 进行清理；脚本、事件处理程序和嵌入式表单控件被移除。纯标签属性和标量值始终是文本。 `getLabelClass` 替代默认类计算；选中的类仍然被添加。 `getIconClass` 返回 CSS 类；空字符串隐藏图标。不支持回调字符串求值或 HTML 哨兵。切换富 Documents 查看 Bag 属性更新两个树。这些示例不实现徽章、行操作或拖放。

**示例数据:** `03-callbacks_and_icons_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

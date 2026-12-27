# HTML 编辑器

**试试这个:** 编辑代码，然后切换到预览和富文本。三个视图共享一个草稿；预览显示 HTML，不运行其脚本。

`codeMirror`, `htmlPreview` 和 `htmlEditor` 绑定到 Data 中的同一个 HTML 字符串。预览使用没有脚本执行的沙盒 iframe。Jodit 编辑 body；head 内容、文档属性和受保护的 body 块在可视编辑中保留。受保护的块必须在代码中更改。富文本编辑使用 DOM 序列化，因此 HTML 源的格式可能会改变。任何视图都不执行 Python 或 JavaScript。

**示例数据:** `03-html_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认值初始化 UI 状态；绑定处理后续编辑。

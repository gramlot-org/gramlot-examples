# Typst 和 PDF

**试试看:** 编辑示例文档并检查其预览，然后生成 PDF。编译在本地运行；此示例使用捆绑的字体且不包含外部导入。

CodeMirror 和 `typstPreview` 共享同一个 Data 字符串。可选的 `typst`
集合包括浏览器 Worker、WASM 编译器/渲染器和本地字体。它在标准集之外，因此此页面在 `gramlots`
(`gramlot.collections.typst` 用 Python， `@gramlot/gramlot/collections/typst` 用 JavaScript）声明它；未声明它的页面永远不会加载编译器。Source 和预览在宽屏上并排显示，在窄屏上堆叠。SVG 和 PDF 来自当前草稿；语法错误会禁用下载并显示编译器诊断。同一页面可以导出供无服务器使用。

第一个端口支持自包含文档，不支持文件系统导入或远程包。浏览器编译使用 Typst 0.14.2；编辑器语法支持 0.15 语法，因此更新的构造可以被高亮显示但被编译器拒绝。IDE 为 `.typ` 文档添加 Code 和 Preview 选项卡；保存仍然只通过现有的远程编辑门写入源代码。

**示例数据:** `05-typst_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

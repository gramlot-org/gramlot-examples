# 客户详情

更改客户类型、编辑联系方式并返回之前的类型：其草稿保持可用。

## 为什么在这里使用 grouplet？

远程参数选择客户字段。常见联系方式数据与实时预览共享；切换片段不会丢弃草稿。

这是一个可编辑的业务场景，包含完整字段和实时预览。相同的类型化 Source/Data 机制处理所有输入和更新。每个必需的 Python `@source` 方法在代码中可见；JavaScript 页面等效。

## 试试看

更改客户类型、编辑联系方式并返回之前的类型：其草稿保持可用。编辑多个字段并比较预览。文本字段在您输入时更新。打开检查器以查看不同的数据路径。重新加载浏览器页面会重置示例；本课程中没有数据库保存。

## 遗留参考

GenroPy `test_grouplets/01_grouplet_basics.py` 演示完整的地址和联系方式编辑器、显式值路径和同时 grouplets。嵌套情况还使用了 `08_grouplet_edge_cases.py` 和
`resources/grouplets/examples/recursive_grouplet.py`的组合/相对作用域课程。这些示例使用显式 Gramlot `@source` 方法；它们不声称遗留资源加载器或延迟递归选项卡已被移植。

## 边界

Grouplets 组成可编辑的部分。它们本身不提供表单保存/取消、数据库持久性、向导或网格。这里的面板是普通布局和 CSS，而不是 GroupletCard 或 GroupletForm 的实现。

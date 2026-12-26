# 嵌套分组件

编辑站点联系方式、地址和访问备注，然后重新加载组合部分，不会丢失草稿。

## 为什么在这里使用分组件？

外部 @source site_profile 在相对路径上组合 contact_fields 和 address_fields 。重新加载会重建这些片段，同时保留其可编辑的数据。

这是一个可编辑的业务场景，包含完整字段和实时预览。相同的类型化 Source/Data 机制处理所有输入和更新。每个必需的 Python `@source` 方法在代码中可见；JavaScript 页面等效。

## 尝试一下

编辑站点联系方式、地址和访问备注，然后重新加载组合部分，不会丢失草稿。编辑多个字段并比较预览。文本字段随您输入而更新。打开检查器以查看不同的数据路径。重新加载浏览器页面会重置示例；本课程中没有数据库保存。

## 旧版参考

GenroPy `test_grouplets/01_grouplet_basics.py` 演示完整的地址和联系方式编辑器、显式值路径和同时分组件。嵌套情况也使用了 `08_grouplet_edge_cases.py` 和
`resources/grouplets/examples/recursive_grouplet.py`的组合/相对作用域课程。这些示例使用显式 Gramlot `@source` 方法；它们不声称旧版资源加载器或延迟递归选项卡已被移植。

## 边界

分组件组合可编辑的部分。它们本身不提供表单保存/取消、数据库持久性、向导或网格。这里的面板是普通的布局和 CSS，不是 GroupletCard 或 GroupletForm 的实现。

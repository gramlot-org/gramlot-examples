# 独立地址编辑器

编辑订单的收货地址，同时保持其账单地址不变。

## 为什么在这里使用分组件？

一个@source address_fields 方法在分别的order.billing和order.shipping路径下构建两个完整的编辑器。路由预览跟随数据，无需进一步的RPC调用。

这是一个可编辑的业务场景，具有完整的字段和实时预览。相同的类型化Source/Data机制处理所有输入和更新。每个必需的Python `@source` 方法在代码中可见；JavaScript页面是等效的。

## 试试看

编辑订单的收货地址，同时保持其账单地址不变。编辑多个字段并比较预览。文本字段在您键入时更新。打开检查器以查看不同的数据路径。重新加载浏览器页面会重置示例；本课程中没有数据库保存。

## 旧版参考

GenroPy `test_grouplets/01_grouplet_basics.py` 演示完整的地址和联系人编辑器、显式值路径和同时分组件。嵌套情况还使用了 `08_grouplet_edge_cases.py` 和
`resources/grouplets/examples/recursive_grouplet.py`的组合/相对作用域课程。这些示例使用显式Gramlot `@source` 方法；它们不声称旧版资源加载器或延迟递归选项卡已被移植。

## 边界

分组件组合可编辑部分。它们本身不提供表单保存/取消、数据库持久性、向导或网格。这里的面板是普通布局和CSS，不是GroupletCard或GroupletForm的实现。

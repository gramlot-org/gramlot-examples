# 搜索 · 文本、数字和日期

一个 FrameGrid、八个示例产品和一个搜索控制。圆角字段包含列选择器、搜索图标和一个内部清除按钮。仅当有文本时才显示清除按钮。列标签具有单独的细微背景；焦点使用没有外部光晕的中性边框。单击圆形信息图标可获得适合所选列的说明。

## 试试看

| 选择 | 输入 | 结果 |
| --- | --- | --- |
| 所有列 | `lamp` | 黄铜灯和台灯 |
| 产品 | `lamp\|desk` | 黄铜灯、橡木书桌和台灯 |
| 类别 | `^Furniture$` | 四条家具记录 |
| 数量 | `> 2` | 四个超过两个单位的产品 |
| 数量 | `= 0` | 吊灯 |
| 单价 | `<= 100` | 黄铜灯、台灯和壁灯 |
| 已更新 | `>= 2026-10-15` | 五个在 10 月 15 日或之后更新的产品 |

文本是不区分大小写的正则表达式。纯词在任何地方搜索；
`^` 和 `$` 锚定其开始/结束，以及 `|` 表示其中一种替代方案。 **所有列**
搜索其显示的文本。选定的数字/日期列使用 `=`, `>`, `>=`, `<`, `<=` 或 `!` （不相等）比较其原始 Bag 值。

使用十进制标点符号和来自浏览器区域设置的本地日期；也接受 ISO 日期。此页面不强制任何区域设置。输入保持视觉上为空，直到您输入内容。单击 **搜索说明** （圆形 i）以查看所选列的语法；单击外部或按 Escape 以关闭说明。

输入 `>` 仅在“数量”中：出现说明，最后有效的结果保持可见。完成比较以应用它。内部 **×** 或 **Escape**
清除输入并恢复所有行。切换列会清除旧查询。排序标头、搜索后清除会保留当前排序。

## 阅读代码

```python
frame = pane.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True, height='330px')
s = frame.grid.struct()
s.column('description', name='Product')
s.column('quantity', name='Quantity', dtype='L')
s.column('price', name='Unit price', dtype='N')
s.column('updated', name='Updated', dtype='D')
```

`searchOn=True` 启用所有列加上声明的列。使用
`searchOn='Product:description,Stock:quantity'` 用于受限菜单和您自己的标题，或 `searchOn='*LRN'` 仅用于数字列。

已接受的过滤器和派生的 `filtered` 位置属于此网格的集合视图。原始 Bag 记录是共享的且未更改。搜索是常驻的，不会向服务器发送查询。相邻的 `_data.tytx` 存储示例数据；Python 和 JavaScript 作者编写等效的 Source。该课程不添加应用本地过滤、事件处理程序或重复组件样式。
